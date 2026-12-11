import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { Experience } from "@/components/ui/experience";
import { ProjectCard } from "@/components/ui/project-card";
import {
  aiIndustryExperience,
  aiResponsibleUse,
  projects,
  sourceLabels,
} from "@/content/profile";

export const metadata: Metadata = {
  title: "AI Engineering",
  description:
    "AI-assisted quality engineering: GitHub Copilot in test automation work (alongside manual testing), how AI is used responsibly, and the status of portfolio workflows.",
};

const aiProjects = projects.filter(
  (p) => p.title === "AI-Assisted Test Creation Workflow",
);

export default function Page() {
  return (
    <>
      <PageHeader
        title="AI Engineering"
        description="How I use AI-assisted tools in quality engineering. Each item is labeled by where it comes from, and each portfolio item shows its real status."
        eyebrow={<Badge variant="info">{sourceLabels.industry}</Badge>}
      />
      <Section
        id="industry"
        title="AI-assisted automation in industry work"
        description="The verified part: I have used AI-assisted development tools, including GitHub Copilot, when building test automation."
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {aiIndustryExperience.map((item) => (
            <li key={item.title}>
              <Experience {...item} />
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="responsible-use"
        title="Using AI responsibly"
        description="The practices I apply when AI helps write or review test code."
        className="border-y border-border bg-surface"
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {aiResponsibleUse.map((item) => (
            <li key={item.title}>
              <Card className="h-full">
                <CardTitle>{item.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="portfolio"
        title="Portfolio work"
        description="Portfolio items demonstrate and extend skills from my professional experience. A planned item has not been built yet."
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {aiProjects.map((project) => (
            <li key={project.title}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
