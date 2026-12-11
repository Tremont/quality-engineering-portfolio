import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { skillGroups, sourceLabels } from "@/content/profile";

export const metadata: Metadata = {
  title: "Skills",
  description:
    "Quality engineering and test practices, automation, API testing, CI/CD, programming languages, and AI-assisted engineering.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Skills"
        description="Manual and automated quality engineering practices, tools, and languages from my prior industry experience. No proficiency ratings are claimed."
        eyebrow={<Badge variant="info">{sourceLabels.industry}</Badge>}
      />
      {skillGroups.map((group, index) => (
        <Section
          key={group.id}
          id={group.id}
          title={group.label}
          description={group.description}
          className={index % 2 === 1 ? "border-y border-border bg-surface" : ""}
        >
          <p className="mb-4 text-sm text-muted-foreground">
            {sourceLabels[group.source]}
          </p>
          <ul className="flex flex-wrap gap-2" aria-label={group.label}>
            {group.items.map((item) => (
              <li key={item}>
                <Badge>{item}</Badge>
              </li>
            ))}
          </ul>
        </Section>
      ))}
    </>
  );
}
