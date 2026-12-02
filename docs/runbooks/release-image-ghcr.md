# Release image (GHCR) runbook

A manual-deploy stepping stone. Publishing a GitHub Release builds the Dockerfile for `linux/amd64` and pushes it to `ghcr.io/tremont/quality-engineering-portfolio` (workflow: `.github/workflows/release-image.yml`). It does not deploy anything and does not change `deploy.yml`. The Phase 4 main-only runner deploy remains the target design (see [ADR 0001](../adr/0001-ingress-cloudflare-tunnel.md) and the [roadmap](../roadmap.md)).

## Tags

Each image gets two tags: the release tag (for example `v1.0.0`) and the short commit SHA. There is no `latest` tag, so a deploy always names an exact version.

## Publish an image

1. Create and publish a GitHub Release with a tag such as `v1.0.0` (pushing a `v*` tag also triggers the workflow).
2. Confirm the **Release image** workflow run succeeds in the Actions tab.

## Make the package public

New GHCR packages are private by default. So the NAS can pull without credentials:

1. On GitHub open the repository's **Packages** and select `quality-engineering-portfolio`.
2. Open **Package settings**, go to the danger zone, and change visibility to **Public**.

Keep it private instead if preferred, and run `docker login ghcr.io` on the NAS with a personal access token that has `read:packages`. Never commit that token.

## Deploy on the NAS

1. Set `WEB_IMAGE=ghcr.io/tremont/quality-engineering-portfolio:<tag>` in the `.env` next to the compose file (alongside `CLOUDFLARE_TUNNEL_TOKEN`).
2. In UGREEN Container Manager, pull the image and redeploy the project. With the CLI: `docker compose pull web` then `docker compose up -d`, using the same compose files as the deployment.
3. Verify the `web` container reports healthy and the site responds.

## Roll back

Set `WEB_IMAGE` back to the previous tag in `.env` and redeploy as above. Earlier tags stay in GHCR, so rollback needs no rebuild.
