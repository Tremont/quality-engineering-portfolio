# ADR 0001: Use Cloudflare Tunnel for ingress

- **Status:** Accepted
- **Deciders:** Site owner (djuan.dev)

## Context

The portfolio site (Next.js, TypeScript, Tailwind, Docker) is self-hosted on a UGREEN NAS and served at `djuan.dev`, whose DNS is managed on Cloudflare. Deployments run only from `main` through a self-hosted GitHub Actions runner on the NAS (no Watchtower). Branch flow is `feature/*` -> `develop` -> `main`.

We need to choose how public traffic reaches the container on the NAS.

## Decision drivers (in priority order)

1. **Security**: minimal attack surface and no exposure of the home network.
2. **Simplicity**: low operational burden for a single static-ish site.
3. **Privacy**: minimal exposure of the origin and of visitor data.
4. **Demonstrating self-hosting and deployment skills**.

## Options considered

### Option A: Cloudflare Tunnel (`cloudflared` container in the Compose stack)

`cloudflared` makes an outbound-only connection to Cloudflare and forwards requests for `djuan.dev` to the app container over the internal Compose network.

### Option B: Cloudflare DNS (proxied) + Nginx Proxy Manager (NPM)

DNS records point to the home public IP. The router forwards 80/443 to NPM on the NAS, which terminates TLS (Let's Encrypt) and proxies to the app.

## Decision

**Adopt Option A, Cloudflare Tunnel.** Run `cloudflared` as a service in the same Docker Compose stack as the app. Do not publish app ports on the host. The tunnel token is stored as a secret (GitHub Actions secret / NAS environment file, never committed).

## Comparison

| Criterion                       | A: Cloudflare Tunnel                                        | B: DNS + NPM                                                                          |
| ------------------------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------------------- |
| Inbound ports / port forwarding | None (outbound only)                                        | 80/443 forwarded to NAS                                                               |
| Origin IP exposure              | Not exposed                                                 | Exposed unless strictly locked to Cloudflare IP ranges; home IP is at risk of leaking |
| TLS certificates                | Handled at the Cloudflare edge; no renewal to manage        | Let's Encrypt issuance/renewal to operate                                             |
| Extra attack surface            | `cloudflared` (outbound client)                             | NPM proxy plus its admin UI (port 81) and router exposure                             |
| Operational complexity          | One container, one token                                    | Proxy host config, certs, router/DDNS, firewall rules                                 |
| Privacy                         | Cloudflare sees traffic                                     | Cloudflare also sees traffic when proxied; origin IP additionally exposed             |
| Availability dependency         | Cloudflare (and tunnel connectivity)                        | Cloudflare (if proxied) plus home IP/router/port-forward health                       |
| Showcases                       | Compose, runner deploys, healthchecks, rollback, WAF/Access | Same, plus manual reverse-proxy and TLS work                                          |
| Multi-service routing           | Possible via ingress rules, less visual                     | Strong, with GUI-based host routing                                                   |

## Consequences

**Positive**

- No router changes, no open ports, and the home IP is not exposed.
- No certificate management; fewer moving parts to patch.
- Cloudflare WAF, rate limiting, and Access policies can be applied at the edge.

**Negative / tradeoffs (stated honestly)**

- **Privacy is roughly equal, not better.** In both options Cloudflare terminates TLS and can see traffic when proxied. Mitigations: keep analytics minimal or off, avoid third-party scripts, and publish a short privacy note.
- **Dependency on Cloudflare**: an outage or account issue takes the site down. Acceptable for a portfolio; the site can fall back to Option B if needed.
- **Less manual TLS/reverse-proxy skill on display** than NPM. This is offset by showcasing Docker Compose, healthchecks, runner-based deploys from `main`, rollback, and Cloudflare WAF/Access configuration.
- **Token is a sensitive secret**: a leaked token allows tunnel hijacking. Mitigate with secret storage, rotation, and least-privilege Cloudflare API access.

**Validation of the recommendation:** No materially better option was found against the stated priorities. Option B only wins on the fourth driver, which ranks last. Origin lockdown with only Cloudflare IPs allowed in Option B narrows but does not remove the port-forwarding and admin-UI exposure.

## Revisit

Reconsider Nginx Proxy Manager (or Traefik/Caddy behind the tunnel) if multiple internal services need host-based routing. Option B can also be added later behind the tunnel without changing this decision.
