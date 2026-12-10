# Roadmap

Branch flow: `feature/*` -> `develop` -> `main`. Deploys happen only from `main` via the self-hosted GitHub Actions runner on the NAS. Ingress: see [ADR 0001](adr/0001-ingress-cloudflare-tunnel.md).

## Phases

| Phase | Name                    | Focus                                                                                          |
| ----- | ----------------------- | ---------------------------------------------------------------------------------------------- |
| 0     | Foundation              | Repo setup, Next.js App Router + TypeScript + Tailwind, linting, branch protections, docs/ADRs |
| 1     | CI/CD + containers      | Dockerfile, Compose stack, GitHub Actions (lint, test, build), Playwright smoke tests          |
| 2     | Design system           | Tokens, base components, layout, accessibility baseline                                        |
| 3     | Content                 | Professional Experience page and other site content (detailed below)                           |
| 4     | NAS deploy + Cloudflare | Runner-based deploy from `main`, `cloudflared` tunnel, healthchecks, rollback, WAF/Access      |
| 5     | Polish                  | Performance, accessibility audit, SEO, minimal privacy-respecting analytics, final review      |

**Status:** Phases 0-2 are merged into `develop` (see [ADR 0003](adr/0003-design-system.md)). Phase 3 content pages (Home, Professional Experience, Skills, Projects, Resume, Contact) are implemented on `feature/content-pages`, driven by the typed model in `src/content/profile.ts`. The resume PDF is at `public/resume.pdf`, and email, LinkedIn and city are listed in `contactLinks`. The AI Engineering and Automation Showcase pages are implemented on `feature/ai-and-automation-pages` from the same model; the AI-assisted test creation workflow is still Planned.

## Phase 3: Professional Experience page

### Content integrity rules

- Everything on this page that comes from the author's work history is **prior industry experience** and must be labeled as such.
- Use only the verified facts below. Do **not** invent metrics, percentages, cost savings, productivity gains, employer names, or dates.
- Anything added later must be verified by the owner before publishing.

### Verified facts (source: industry)

- 7 years of QA experience
- 1,000+ automated test cases created and maintained
- Helped modernize API automation by migrating more than 20,000 API test cases from Postman to Bruno while maintaining validation coverage and CI/CD compatibility (not sole ownership)
- Contributed to the maintenance, execution, and evolution of a quality engineering program encompassing more than 40,000 enterprise test cases (not ownership of all cases, and not all automated)
- Playwright smoke tests supporting CI/CD validation
- Experience with Selenium, Cypress, Cucumber, and Playwright
- Experience with REST API testing
- Experience with Jenkins, Bamboo, GitHub Actions, and ArgoCD
- Experience with Java, JavaScript, TypeScript, Python, and SQL
- Experience implementing API, UI, integration, and end-to-end automation
- Experience using AI-assisted development tools including GitHub Copilot

These are stated as experience only; no proficiency levels or years-per-tool are claimed.

### Content model

Content lives in typed data (e.g. `content/experience.ts`), not hard-coded in components.

```ts
type ExperienceItem = {
  id: string;
  source: "industry" | "portfolio"; // industry = prior work; portfolio = built in this project
  category:
    | "summary"
    | "achievement"
    | "test-frameworks"
    | "languages"
    | "cicd-delivery"
    | "api-testing"
    | "test-scope"
    | "ai-tools";
  title: string;
  description?: string;
  tags?: string[];
};
```

- `source: "industry"` items render with a visible "Prior industry experience" label.
- `source: "portfolio"` items (e.g. this site's Playwright smoke tests and CI/CD) render with a "This portfolio" label, so the two are never conflated.

### Page sections

1. **Header**: title, short summary stating "7 years of QA experience" and the prior-experience label.
2. **Highlights**: 1,000+ automated tests created and maintained; contributed to a 40,000+ test case enterprise quality program; helped migrate 20,000+ API test cases from Postman to Bruno; Playwright smoke tests supporting CI/CD validation.
3. **Test scope**: API, UI, integration, and end-to-end automation.
4. **Test frameworks**: Selenium, Cypress, Cucumber, Playwright.
5. **API testing**: REST API testing; Postman to Bruno migration.
6. **CI/CD & delivery tools**: Jenkins, Bamboo, GitHub Actions, ArgoCD.
7. **Languages**: Java, JavaScript, TypeScript, Python, SQL.
8. **AI-assisted development tools**: including GitHub Copilot.
9. **Applied in this portfolio** (`source: "portfolio"`): links to this repo's CI, tests, and deployment docs.

### Accessibility considerations

- Semantic landmarks and a logical heading hierarchy (single `h1`, `h2` per section).
- Source labels use text, not color alone; WCAG AA contrast.
- Fully keyboard navigable with visible focus; skip link available.
- Lists use real `ul`/`li`; numbers are plain text, not images.
- Respect `prefers-reduced-motion`; no motion-only information.
- Responsive and zoomable to 200% without loss of content.

### Acceptance criteria

- [ ] Every industry item is labeled as prior industry experience.
- [ ] Page contains only the verified facts above; no invented metrics, employers, or dates.
- [ ] Content is driven by the typed model with the `source` field.
- [ ] Industry and portfolio items are visually and textually distinguishable.
- [ ] Automated accessibility checks (e.g. axe via Playwright) pass with no serious violations.
- [ ] Keyboard-only and screen-reader walkthrough completed.
- [ ] Page is covered by a Playwright smoke test and passes in CI.
- [ ] Lighthouse accessibility score is at least 95 (target).

## Feature backlog

Ordered list of upcoming work. Status is Planned unless noted. Content rules (verified facts only, no invented metrics) apply to every item.

| #   | Item                                                                                                                                                                        | Status                       |
| --- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| 1   | AI Engineering and Automation Showcase pages                                                                                                                                | In progress (PR pending)     |
| 2   | Phase 4 production go-live: NAS runner, production environment, tunnel, required status checks                                                                              | Planned                      |
| 3   | Add employers, dates and metrics from the resume to the Experience page, pending the owner's confirmation                                                                   | Planned (needs confirmation) |
| 4   | Showcase: Playwright UI tests and API contract/negative tests (restful-booker)                                                                                              | Planned                      |
| 5   | Showcase: Bruno API collection demo                                                                                                                                         | Planned                      |
| 6   | Showcase: AI-assisted test generation workflow demo                                                                                                                         | Planned                      |
| 7   | Reporting: a unified quality report across the repos (for example a consolidated test, accessibility and CI report published as an artifact or a page); scope to be defined | Planned                      |
| 8   | AI agents to automate future features: a documented, reviewable workflow where agents draft feature branches and PRs, with CI as the gate and a human approving the merge   | Planned (design to follow)   |

### Guardrails for AI agents (item 8)

- Content uses verified facts only; no invented metrics, employers or dates.
- No auto-merge: a human reviews and approves every merge.
- No secrets in prompts, code or logs.
- CI must pass before review.

## Interim release images

Until the Phase 4 main-only runner deploy is live, a published GitHub Release builds and pushes a versioned image to GHCR (no `latest` tag) for manual deployment on the NAS. This is a stepping stone, not a replacement for Phase 4. See [the runbook](runbooks/release-image-ghcr.md).
