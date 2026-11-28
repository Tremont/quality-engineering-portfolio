export type ExperienceSource = "industry" | "portfolio";

export const sourceLabels: Record<ExperienceSource, string> = {
  industry: "Prior industry experience",
  portfolio: "This portfolio",
};

// Verified facts (prior industry experience). See docs/roadmap.md, Phase 3.
export const industryStats = [
  { value: "7", label: "years of QA experience" },
  { value: "1,000+", label: "automated test cases created and maintained" },
  { value: "20,000+", label: "test cases migrated from Postman to Bruno" },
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
