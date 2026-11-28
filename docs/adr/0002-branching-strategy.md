# ADR 0002: Branching strategy (feature/* -> develop -> main)

- **Status:** Accepted
- **Deciders:** Site owner (djuan.dev)

## Context

The portfolio is a single-owner project that deploys to a self-hosted NAS through a GitHub Actions runner. We need a branching model that keeps production stable, gives an integration point for validating work together, and makes deployment unambiguous.

## Decision drivers

1. **Production safety**: only reviewed, validated code reaches production.
2. **Simplicity**: a small, easy-to-explain model for one maintainer.
3. **Deployment clarity**: exactly one branch deploys.
4. **Demonstrating professional workflow** (PRs, CI gates, environments).

## Options considered

### Option A: `feature/*` -> `develop` -> `main` (chosen)

- `main`: production-ready code only. The only branch that deploys.
- `develop`: integration branch where finished work is combined and validated before release.
- `feature/*`: short-lived branches for active development. `fix/*`, `content/*`, and `chore/*` prefixes follow the same flow.

### Option B: Trunk-based (only `main`)

Short-lived branches merge straight into `main`, which deploys on every merge. Simpler, but every merge is an immediate production release, and there is no staging point for batching or soaking changes.

## Decision

**Adopt Option A.** All changes land via pull request: `feature/*` into `develop`, then `develop` into `main` for release. Nothing is committed directly to `main` or `develop`.

## Consequences

**Positive**

- `main` always reflects what is (or is about to be) in production.
- `develop` gives a place to validate integrated changes before release.
- Deploys are tied to `main` alone, so a feature branch can never ship by accident.

**Negative / tradeoffs**

- Extra promotion step (`develop` -> `main`) adds overhead for a one-person project.
- Risk of `develop` and `main` drifting; keep `develop` rebased or merged from `main` after releases and keep branches short-lived.

## Enforcement

Currently configured in the repository:

- **Branch protection** on `main` and `develop`: pull request required (0 required approvals), force pushes and deletions disallowed. Admins are not enforced.
- **CI**: `.github/workflows/validate.yml` (job `validate`: lint, format check, type check, build, Playwright smoke + axe) runs on pull requests to, and pushes to, `develop` and `main`.
- **Deploy**: `.github/workflows/deploy.yml` triggers only on pushes to `main`, runs on the self-hosted `nas-prod` runner, and uses the `production` environment.

Not yet configured (follow-ups):

- Require the `validate` status check on `main` and `develop`.
- Optionally enforce rules for admins and add required reviewers or environment protection rules on `production`.
- NAS runner setup (label `nas-prod`), without which deploys will not run.
