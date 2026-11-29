# Runbook: Phase 4A, connect the Cloudflare Tunnel

Connects the site running on the UGREEN NAS to `djuan.dev` through a Cloudflare Tunnel, as decided in [ADR 0001](../adr/0001-ingress-cloudflare-tunnel.md).

**Starting state:** the Compose deployment is validated and reachable locally at `http://NAS-IP:3000`. A tunnel exists in Cloudflare but is not connected. The domain `djuan.dev` is on Cloudflare.

**Target state:** `https://djuan.dev` is served through the tunnel. The `web` service publishes no host ports and the only network path in is the outbound `cloudflared` connection.

Cloudflare dashboard labels change over time. Where a step depends on the Cloudflare UI, this runbook describes it generically; follow the current dashboard wording.

## Pre-flight checklist

- [ ] The NAS has Docker and Docker Compose, and the repo checked out (or the self-hosted runner set up) at the commit to deploy.
- [ ] The `web` image builds and is healthy locally (`/api/health` returns OK on the NAS).
- [ ] `djuan.dev` is an active zone in the Cloudflare account.
- [ ] A tunnel exists in Cloudflare Zero Trust (Networks, Tunnels) and you can copy its token.
- [ ] `djuan.dev` (and `www`, if you decide to serve it) has no existing A, AAAA or CNAME record that conflicts with the tunnel record (see step 3).
- [ ] The NAS clock is correct (NTP enabled) and it can reach the internet outbound. No inbound port forwarding is needed or wanted.
- [ ] The cloudflared image tag in `docker-compose.prod.yml` is an exact version, not a floating tag. Check it with `grep image docker-compose.prod.yml` and read the release notes for that version if it is new.

## 1. Create the cloudflared container

Production is started with both compose files:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

- `docker-compose.yml` defines the `web` service (read-only filesystem, dropped capabilities, healthcheck, no published ports).
- `docker-compose.prod.yml` adds `cloudflared`, which runs `tunnel --no-autoupdate run`, reads `TUNNEL_TOKEN` from `CLOUDFLARE_TUNNEL_TOKEN`, and starts only after `web` is healthy.
- Compose refuses to start if `CLOUDFLARE_TUNNEL_TOKEN` is unset. This is intended.

**Do not use `docker-compose.dev.yml` in production.** The dev file is for local development; it is not designed around the tunnel-only model. Using it on the NAS could publish ports or relax the hardening that production relies on. Production must use only the two files above.

Because `web` publishes no ports, `http://NAS-IP:3000` stops working once production is started this way. That is expected (see step 5).

## 2. Supply `CLOUDFLARE_TUNNEL_TOKEN` securely

**Rules:** never commit the token, never paste it into chat, issues, PRs or logs, and never put it in a compose file or the image. Anyone with the token can run your tunnel.

**Get the token:** in Cloudflare Zero Trust, open the tunnel, choose the Docker install option, and copy only the token value (the long string after `--token`). Treat the whole install command as sensitive.

**Option A: deploys from the self-hosted runner (normal path)**

1. In GitHub, open Settings, Environments, `production`.
2. Add an environment secret named `CLOUDFLARE_TUNNEL_TOKEN`.
3. `deploy.yml` passes it to the job environment; Compose reads it from there. It must be an environment secret on `production`, so only deploys from `main` can use it.

**Option B: manual run on the NAS**

Keep the token in a root-only file outside the repository:

```bash
sudo install -d -m 700 /root/qe-portfolio
sudo sh -c 'umask 177; printf "CLOUDFLARE_TUNNEL_TOKEN=%s\n" "<paste-token>" > /root/qe-portfolio/prod.env'
sudo ls -l /root/qe-portfolio/prod.env   # expect -rw------- root root
sudo docker compose --env-file /root/qe-portfolio/prod.env \
  -f docker-compose.yml -f docker-compose.prod.yml up -d
```

Replace `<paste-token>` yourself and clear your shell history afterwards if it recorded the command. The path is an example; any root-only location outside the repo works.

**Rotating the token:** create or roll the token in Cloudflare Zero Trust (the tunnel's token or refresh option), update the GitHub environment secret and/or the NAS env file, then re-run the `up -d` command so `cloudflared` restarts with the new value. Confirm the tunnel shows Healthy. Rotate immediately if the token is ever exposed.

## 3. Configure the public hostname for `djuan.dev`

In Zero Trust, open the tunnel, then its public hostname (published application) settings, and add:

| Field     | Value                            |
| --------- | -------------------------------- |
| Subdomain | empty (apex)                     |
| Domain    | `djuan.dev`                      |
| Path      | empty                            |
| Service   | type HTTP, URL `http://web:3000` |

- The service URL is `http://web:3000`, **not** `localhost:3000` or the NAS IP. `cloudflared` runs in its own container and reaches `web` by its Compose service name over the Docker network. Plain HTTP is fine here because traffic stays on the internal Docker network; TLS is terminated at Cloudflare.
- When the hostname is saved through the dashboard, Cloudflare normally creates a proxied DNS CNAME record for the hostname pointing to `<TUNNEL-ID>.cfargotunnel.com`. Verify in DNS (Records) that `djuan.dev` is a proxied (orange cloud) CNAME to that target. If the dashboard reports a conflicting record, delete the old A, AAAA or CNAME record for that name first, then add the hostname again.
- **`www` decision:** choose one and record it here. Either (a) add a second public hostname `www.djuan.dev` with the same service, or (b) add a Cloudflare redirect rule from `www.djuan.dev` to `https://djuan.dev`. Option (b) keeps one canonical URL and is preferred; either way `www` needs a proxied DNS record to exist. Decision: _to be recorded when made._

## 4. Verify tunnel health

On the NAS:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml ps
docker compose -f docker-compose.yml -f docker-compose.prod.yml logs --tail=50 cloudflared
```

Expect:

- `web` is `healthy` and `cloudflared` is `running` (not restarting).
- `cloudflared` logs show it registering one or more tunnel connections to Cloudflare, and no repeated authentication or connection errors.

In the Cloudflare dashboard, the tunnel status should read **Healthy** (connectors connected). Inactive or Down means no connector is connected (see troubleshooting).

## 5. Validate HTTPS access

From a machine outside your home network (or any machine, since the site is public):

```bash
curl -I https://djuan.dev
curl -s https://djuan.dev/api/health
curl -vI https://djuan.dev 2>&1 | grep -iE "subject|issuer|expire|server:|cf-ray"
```

Expect:

- HTTP status 200 (or a 301/308 only if a redirect is intentionally configured).
- `/api/health` returns the same successful response as it does locally.
- The certificate is valid for `djuan.dev` and issued via Cloudflare, and response headers include `server: cloudflare` and a `cf-ray` header. This confirms traffic is passing through Cloudflare.
- In a browser, the padlock shows a valid certificate and the site loads without mixed-content warnings.

Confirm the origin is no longer directly exposed:

```bash
docker compose -f docker-compose.yml -f docker-compose.prod.yml ps   # web shows no published ports
curl -m 5 http://NAS-IP:3000                                          # expect connection refused or timeout
```

Also confirm the router has no port forwards to the NAS for this site.

## 6. Troubleshooting

| Symptom                                                                   | Likely cause                                                                | Check and fix                                                                                                                                            |
| ------------------------------------------------------------------------- | --------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `docker compose up` errors "set CLOUDFLARE_TUNNEL_TOKEN"                  | Token missing from the environment or `--env-file`                          | Provide it per step 2. Do not edit the compose file to hardcode it.                                                                                      |
| `cloudflared` logs show unauthorized or invalid token, container restarts | Token is wrong, truncated, includes extra text, or was rotated              | Re-copy only the token value, update the secret or env file, then `up -d` again.                                                                         |
| Tunnel shows Down or Inactive in the dashboard                            | No connector running or connected                                           | `ps` and `logs cloudflared`. Check the container is up, the token is right, outbound internet works from the NAS, and the NAS clock and DNS are correct. |
| 502 Bad Gateway                                                           | `cloudflared` reaches Cloudflare but cannot reach the origin                | Confirm the service URL is `http://web:3000`, `web` is healthy, and both containers are on the same Compose project network.                             |
| Wrong origin URL (`localhost:3000`, NAS IP)                               | Public hostname service points at the host instead of the `web` container   | Edit the public hostname and set the service to `http://web:3000`. `localhost` inside the `cloudflared` container is the container itself.               |
| Error 1033 (tunnel error)                                                 | Hostname routes to a tunnel with no active connector                        | Start or fix `cloudflared` (see Down or Inactive), and make sure the DNS record points at the correct tunnel ID.                                         |
| Error 1016 (origin DNS error)                                             | DNS record points to a target that does not resolve, such as a stale record | Recreate the public hostname so Cloudflare writes the correct CNAME, and remove stale records.                                                           |
| Hostname will not save, "record already exists"                           | Existing A, AAAA or CNAME record for the same name                          | Remove or change the conflicting DNS record, then re-add the public hostname.                                                                            |
| `web` unhealthy, `cloudflared` never starts                               | `cloudflared` depends on `web` being healthy                                | `docker compose ... logs web` and check `/api/health` inside the container. Fix the app or image first.                                                  |
| `cloudflared` cannot resolve `web`                                        | Containers on different networks, or run outside the Compose project        | Start both services with the same two-file command in the same project. Avoid `docker run` for `cloudflared`.                                            |
| Connection or TLS errors to Cloudflare, intermittent drops                | NAS clock skew, blocked outbound traffic, or DNS failure                    | Enable NTP, check the NAS DNS settings, and ensure outbound connections are not blocked by firewall rules.                                               |
| Site was working and now is not after a deploy                            | Bad release or bad `cloudflared` version                                    | Use the rollback section below.                                                                                                                          |

## Rollback

1. **Bad application release:** `deploy.yml` health-checks the new image and redeploys the previous image on failure. To roll back manually, set `WEB_IMAGE` to the previous commit-SHA image tag and re-run `docker compose -f docker-compose.yml -f docker-compose.prod.yml up -d`.
2. **Bad cloudflared version:** revert the version bump in `docker-compose.prod.yml` through a PR, or set it back to the last known good tag on the NAS, then re-run the same `up -d` command.
3. **Disconnect the site from the internet:** `docker compose -f docker-compose.yml -f docker-compose.prod.yml stop cloudflared`. The tunnel goes Down, the public site becomes unreachable, and the origin stays unexposed. Alternatively, remove the public hostname in Zero Trust.
4. **Compromised token:** rotate it as described in step 2, then restart `cloudflared`.

Do not roll back by re-publishing port 3000 or adding router port forwards; that abandons the model chosen in ADR 0001.
