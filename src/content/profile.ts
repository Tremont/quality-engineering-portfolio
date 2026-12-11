export type ExperienceSource = "industry" | "portfolio";

export const sourceLabels: Record<ExperienceSource, string> = {
  industry: "Prior industry experience",
  portfolio: "Portfolio project",
};

// Verified facts (prior industry experience). See docs/roadmap.md, Phase 3.
export const industryStats = [
  { value: "7", label: "years of QA experience" },
  { value: "1,000+", label: "automated test cases created and maintained" },
  { value: "20,000+", label: "API test cases migrated from Postman to Bruno" },
];

export const industryToolGroups = [
  {
    label: "Test frameworks",
    items: ["Selenium", "Cypress", "Cucumber", "Playwright"],
  },
  {
    label: "CI/CD and delivery",
    items: ["Jenkins", "Bamboo", "GitHub Actions", "ArgoCD"],
  },
  {
    label: "Languages",
    items: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
];

export const siteConfig = {
  name: "Djuan Ellis",
  title:
    "Quality Engineer | Manual and Automated Testing | AI-Assisted Quality Engineering",
  repoUrl: "https://github.com/Tremont/quality-engineering-portfolio",
};

export const automationShowcase = {
  repoUrl: "https://github.com/Tremont/automation-showcase",
};

export const profileImage = {
  src: "/images/djuan-ellis.jpg",
  alt: "Portrait of Djuan Ellis",
  width: 389,
  height: 336,
};

const repoFile = (path: string) => `${siteConfig.repoUrl}/blob/develop/${path}`;

export const valueProposition =
  "Experienced Quality Engineer with a background in both manual and automated testing, API validation, CI/CD quality practices, test strategy, and modern automation frameworks. I help teams get fast, trustworthy release feedback.";

export const professionalSummary = [
  "Quality engineer with 7 years of QA experience spanning manual and automated testing, API testing, and CI/CD quality validation.",
  "I contributed to the maintenance, execution, and evolution of a quality engineering program encompassing more than 40,000 enterprise test cases, and created and maintained more than 1,000 automated test cases.",
  "I helped modernize API automation by migrating more than 20,000 API test cases from Postman to Bruno while maintaining validation coverage and CI/CD compatibility, and I have worked with Playwright smoke tests that support CI/CD validation.",
  "I use AI-assisted development tools, including GitHub Copilot, as part of my automation workflow.",
];

export type ExperienceItem = {
  title: string;
  source: ExperienceSource;
  description: string;
  tags?: string[];
};

// Every item is prior industry experience; the `source` field is required by the type.
export const experienceItems: ExperienceItem[] = [
  {
    title: "7 years of QA experience",
    source: "industry",
    description:
      "Quality assurance work combining manual and automated testing across API, UI, integration, and end-to-end layers.",
  },
  {
    title: "Enterprise quality engineering program",
    source: "industry",
    description:
      "Contributed to the maintenance, execution, and evolution of a quality engineering program encompassing more than 40,000 enterprise test cases, covering both manual and automated testing, test strategy, and test execution.",
    tags: [
      "Quality engineering",
      "Test strategy",
      "Test execution",
      "Manual and automated testing",
    ],
  },
  {
    title: "Manual testing and test design",
    source: "industry",
    description:
      "Manual and exploratory testing, test case design, and requirements review, alongside regression and smoke testing and release support.",
    tags: [
      "Manual testing",
      "Exploratory testing",
      "Test case design",
      "Requirements review",
    ],
  },
  {
    title: "Defect triage and release support",
    source: "industry",
    description:
      "Defect investigation and triage, and regression and smoke testing in support of releases.",
    tags: [
      "Defect triage",
      "Regression testing",
      "Smoke testing",
      "Release support",
    ],
  },
  {
    title: "Automated test suites",
    source: "industry",
    description:
      "Created and maintained 1,000+ automated test cases using Selenium, Cypress, Cucumber, and Playwright.",
    tags: ["Selenium", "Cypress", "Cucumber", "Playwright"],
  },
  {
    title: "Postman to Bruno migration",
    source: "industry",
    description:
      "Helped modernize API automation by migrating more than 20,000 API test cases from Postman to Bruno while maintaining validation coverage and CI/CD compatibility.",
    tags: [
      "Postman",
      "Bruno",
      "REST API testing",
      "Framework modernization",
      "CI/CD integration",
    ],
  },
  {
    title: "Playwright smoke testing and CI/CD validation",
    source: "industry",
    description:
      "Playwright smoke tests supporting CI/CD validation, with pipeline experience in Jenkins, Bamboo, GitHub Actions, and ArgoCD.",
    tags: ["Playwright", "Jenkins", "Bamboo", "GitHub Actions", "ArgoCD"],
  },
  {
    title: "API, UI, integration, and end-to-end automation",
    source: "industry",
    description:
      "Implemented automation across API, UI, integration, and end-to-end testing layers using Java, JavaScript, TypeScript, Python, and SQL.",
    tags: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    title: "AI-assisted automation development",
    source: "industry",
    description:
      "Used AI-assisted development tools, including GitHub Copilot, when building automation.",
    tags: ["GitHub Copilot"],
  },
];

export type SkillGroup = {
  id: string;
  label: string;
  source: ExperienceSource;
  description: string;
  items: string[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "quality-practices",
    label: "Quality Engineering and Test Practices",
    source: "industry",
    description:
      "Manual and automated testing practices, from planning and analysis through release validation.",
    items: [
      "Manual testing",
      "Exploratory testing",
      "Regression testing",
      "Smoke and sanity testing",
      "Test planning",
      "Test strategy",
      "Requirements analysis",
      "Test execution",
      "Defect investigation",
      "Defect analysis",
      "Defect triage",
      "Release validation",
      "API testing",
      "Risk-based testing",
      "Accessibility testing",
      "Cross-functional collaboration",
    ],
  },
  {
    id: "automation",
    label: "Automation",
    source: "industry",
    description:
      "Automation framework development and UI and end-to-end automation across API, UI, and integration layers.",
    items: [
      "Automation framework development",
      "Selenium",
      "Cypress",
      "Cucumber",
      "Playwright",
    ],
  },
  {
    id: "api-testing",
    label: "API Testing",
    source: "industry",
    description:
      "REST API testing and automation, including helping migrate more than 20,000 API test cases from Postman to Bruno.",
    items: ["REST API testing", "Postman", "Bruno"],
  },
  {
    id: "cicd",
    label: "CI/CD",
    source: "industry",
    description: "Pipelines and delivery tooling used for test validation.",
    items: ["Jenkins", "Bamboo", "GitHub Actions", "ArgoCD"],
  },
  {
    id: "languages",
    label: "Programming Languages",
    source: "industry",
    description: "Languages used to write automation and query data.",
    items: ["Java", "JavaScript", "TypeScript", "Python", "SQL"],
  },
  {
    id: "ai-assisted",
    label: "AI-Assisted Engineering",
    source: "industry",
    description: "AI-assisted development tools used when building automation.",
    items: ["GitHub Copilot"],
  },
];

// AI-assisted quality engineering. Industry items are verified facts only; portfolio items state their real status.
export const aiIndustryExperience: ExperienceItem[] = [
  {
    title: "GitHub Copilot and AI-assisted development tools",
    source: "industry",
    description:
      "Used AI-assisted development tools, including GitHub Copilot, to help build test automation.",
    tags: ["GitHub Copilot"],
  },
];

export const aiResponsibleUse = [
  {
    title: "A person reviews everything",
    description:
      "AI output is a draft. Generated code and tests are read, understood, and changed by me before they are merged.",
  },
  {
    title: "Tests are the verification gate",
    description:
      "Generated tests only count once they run, pass for the right reason, and can fail when the behavior breaks. CI runs them on every pull request.",
  },
  {
    title: "No secrets or private data in prompts",
    description:
      "Credentials, tokens, and non-public data are never pasted into AI tools.",
  },
  {
    title: "Honest attribution of results",
    description:
      "This portfolio separates what AI helped build from what has been verified, and it makes no productivity or accuracy claims about AI.",
  },
];

export type ProjectStatus = "Built" | "In progress" | "Planned";

export type Project = {
  title: string;
  source: "portfolio";
  status: ProjectStatus;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
};

// Portfolio projects demonstrate and extend skills from industry experience. No enterprise metrics.
export const projects: Project[] = [
  {
    title: "Quality Engineering Portfolio",
    source: "portfolio",
    status: "In progress",
    description:
      "This site: Next.js, TypeScript, and Tailwind with a tokenized design system, light/dark themes, and axe accessibility checks in light and dark. It is validated by GitHub Actions on every pull request and uses a feature/* to develop to main branch flow.",
    tags: ["Next.js", "TypeScript", "Playwright", "axe", "GitHub Actions"],
    links: [
      { label: "Source", href: siteConfig.repoUrl },
      {
        label: "Design system ADR",
        href: repoFile("docs/adr/0003-design-system.md"),
      },
      {
        label: "Validation workflow",
        href: repoFile(".github/workflows/validate.yml"),
      },
    ],
  },
  {
    title: "Playwright Automation Demonstrations",
    source: "portfolio",
    status: "Built",
    description:
      "Small demonstrations in the separate automation-showcase repository: a Playwright and TypeScript API suite against JSONPlaceholder, plus this repository's own Playwright smoke and accessibility tests. Small public demonstrations of skills from my professional experience; they are not enterprise-scale.",
    tags: ["Playwright", "TypeScript"],
    links: [
      { label: "automation-showcase repo", href: automationShowcase.repoUrl },
      { label: "This site's e2e suite", href: repoFile("e2e") },
    ],
  },
  {
    title: "Bruno API Testing Examples",
    source: "portfolio",
    status: "Planned",
    description:
      "Example Bruno collections for REST API testing. These are not published yet.",
    tags: ["Bruno", "REST API testing"],
    links: [],
  },
  {
    title: "AI-Assisted Test Creation Workflow",
    source: "portfolio",
    status: "Planned",
    description:
      "A documented workflow for using AI-assisted tools such as GitHub Copilot to create and review automated tests. Not yet published.",
    tags: ["GitHub Copilot", "Test automation"],
    links: [],
  },
  {
    title: "Self-Hosted NAS Infrastructure",
    source: "portfolio",
    status: "In progress",
    description:
      "The site is containerized (non-root, standalone Next.js image) with Docker Compose, built and health-checked in CI. Deployment runs only from main through a self-hosted GitHub Actions runner on a NAS, with SHA-tagged images, a healthcheck, and rollback. NAS rollout is still pending.",
    tags: ["Docker", "Docker Compose", "GitHub Actions", "Self-hosted runner"],
    links: [
      { label: "Dockerfile", href: repoFile("Dockerfile") },
      {
        label: "Deploy workflow",
        href: repoFile(".github/workflows/deploy.yml"),
      },
      {
        label: "Branching ADR",
        href: repoFile("docs/adr/0002-branching-strategy.md"),
      },
    ],
  },
  {
    title: "Cloudflare Tunnel Deployment",
    source: "portfolio",
    status: "In progress",
    description:
      "Ingress through a cloudflared container, with no inbound ports opened and no origin IP exposed. The decision and its tradeoffs against Cloudflare DNS with Nginx Proxy Manager are documented; live rollout is pending.",
    tags: ["Cloudflare Tunnel", "Docker Compose", "Security"],
    links: [
      {
        label: "Ingress ADR",
        href: repoFile("docs/adr/0001-ingress-cloudflare-tunnel.md"),
      },
      {
        label: "Production Compose",
        href: repoFile("docker-compose.prod.yml"),
      },
    ],
  },
];

export type ContactLink = {
  label: string;
  href: string;
  detail: string;
  display: string;
};

export const contactLocation = "Louisville, KY";

// Only confirmed contact details belong here. The phone number is intentionally not listed.
export const contactLinks: ContactLink[] = [
  {
    label: "Email",
    href: "mailto:Djuan.Ellis@gmail.com",
    detail: "Best for recruiter and hiring-manager outreach.",
    display: "Djuan.Ellis@gmail.com",
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/djuan-ellis/",
    detail: "Professional profile.",
    display: "linkedin.com/in/djuan-ellis",
  },
  {
    label: "GitHub",
    href: "https://github.com/Tremont",
    detail: "Source code for this portfolio and related projects.",
    display: "github.com/Tremont",
  },
];

export const resumeConfig = {
  publicPath: "/resume.pdf",
  fileName: "resume.pdf",
};

export type ShowcaseItem = {
  title: string;
  status: ProjectStatus;
  description: string;
  tags: string[];
  links: { label: string; href: string }[];
};

const showcaseFile = (path: string) =>
  `${automationShowcase.repoUrl}/blob/develop/${path}`;

// Describes what exists in Tremont/automation-showcase. Small demonstrations; no coverage numbers.
export const automationShowcaseItems: ShowcaseItem[] = [
  {
    title: "API tests: Playwright and TypeScript",
    status: "Built",
    description:
      "A typed API client, a Playwright fixture, and zod schema checks against JSONPlaceholder, covering positive and negative cases. JSONPlaceholder is a mock API, so write requests return realistic responses but are not stored.",
    tags: ["Playwright", "TypeScript", "zod", "JSONPlaceholder"],
    links: [{ label: "api/ folder", href: showcaseFile("api") }],
  },
  {
    title: "UI tests: Selenium, Java, TestNG, and Maven",
    status: "Built",
    description:
      "A Page Object Model suite that runs against this site, with a DriverFactory for Chrome and Edge, explicit waits, smoke and regression TestNG suites, and screenshots on failure.",
    tags: ["Selenium", "Java", "TestNG", "Maven", "Page Object Model"],
    links: [{ label: "ui/ folder", href: showcaseFile("ui") }],
  },
  {
    title: "Accessibility suite: axe-core",
    status: "Built",
    description:
      "axe-core scans of the main pages in light and dark themes, with a readable report and screenshots when violations are found. Automated scans catch only part of the accessibility issues, so this does not replace manual testing and is not a compliance claim.",
    tags: ["axe-core", "Selenium", "TestNG", "WCAG rules"],
    links: [
      {
        label: "Accessibility notes",
        href: showcaseFile("docs/accessibility.md"),
      },
    ],
  },
  {
    title: "CI with GitHub Actions",
    status: "Built",
    description:
      "Separate API, UI, and accessibility jobs on GitHub-hosted runners. Pull requests run smoke checks; scheduled and manual runs run the full suites, and reports are uploaded as artifacts.",
    tags: ["GitHub Actions", "CI/CD"],
    links: [
      {
        label: "CI workflow",
        href: showcaseFile(".github/workflows/ci.yml"),
      },
      { label: "Roadmap", href: showcaseFile("docs/roadmap.md") },
    ],
  },
];
