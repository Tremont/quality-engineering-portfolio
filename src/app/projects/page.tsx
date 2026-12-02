import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { ProjectCard } from "@/components/ui/project-card";
import { projects } from "@/content/profile";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Portfolio projects covering test automation, API testing, AI-assisted workflows, and self-hosted deployment.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Projects"
        description="Real-world demonstrations of test automation, API testing, accessibility, CI/CD, and deployment practices drawn from professional experience and ongoing technical development."
      />
      <Section
        id="projects"
        title="Portfolio projects"
        description="Built, in progress, or planned. Nothing here claims enterprise results."
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <li key={project.title}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
