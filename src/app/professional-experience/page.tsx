import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Experience } from "@/components/ui/experience";
import { Stats } from "@/components/ui/stats";
import {
  experienceItems,
  industryStats,
  industryToolGroups,
  sourceLabels,
} from "@/content/profile";

export const metadata: Metadata = {
  title: "Professional Experience",
  description:
    "Seven years of QA experience spanning manual and automated testing, API testing, and CI/CD quality validation.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Professional Experience"
        description="Verified highlights from my prior industry experience in manual and automated QA."
        eyebrow={<Badge variant="info">{sourceLabels.industry}</Badge>}
      />
      <Section
        id="highlights"
        title="Highlights"
        description={`${sourceLabels.industry}.`}
      >
        <Stats items={industryStats} />
      </Section>
      <Section
        id="experience"
        title="What I have done"
        description="Each item below is prior industry experience."
        className="border-t border-border bg-surface"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {experienceItems.map((item) => (
            <li key={item.title}>
              <Experience {...item} />
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="toolbox"
        title="Tools and languages"
        description={`${sourceLabels.industry}.`}
      >
        <div className="grid gap-8 md:grid-cols-3">
          {industryToolGroups.map((group) => (
            <div key={group.label}>
              <h3 className="font-semibold">{group.label}</h3>
              <ul
                className="mt-3 flex flex-wrap gap-2"
                aria-label={group.label}
              >
                {group.items.map((item) => (
                  <li key={item}>
                    <Badge>{item}</Badge>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
