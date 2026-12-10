import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { buttonStyles } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import {
  automationShowcase,
  automationShowcaseItems,
  sourceLabels,
  type ProjectStatus,
} from "@/content/profile";

export const metadata: Metadata = {
  title: "Automation Showcase",
  description:
    "A small public repository demonstrating Playwright API tests, a Selenium and TestNG UI suite, axe-core accessibility checks, and GitHub Actions CI.",
};

const statusVariant: Record<ProjectStatus, BadgeVariant> = {
  Built: "success",
  "In progress": "info",
  Planned: "neutral",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Automation Showcase"
        description="A public repository of small demonstrations. They show how I apply skills from my professional experience to structure automation; they are not enterprise-scale and carry no coverage claims."
        eyebrow={<Badge variant="accent">{sourceLabels.portfolio}</Badge>}
      />
      <Section
        id="repository"
        title="The repository"
        description="Tremont/automation-showcase on GitHub. The UI and accessibility suites run against this site, so they stay read-only and low volume."
      >
        <a
          href={automationShowcase.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonStyles()}
        >
          View automation-showcase on GitHub
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      </Section>
      <Section
        id="whats-inside"
        title="What is in it"
        className="border-y border-border bg-surface"
      >
        <ul className="grid gap-6 md:grid-cols-2">
          {automationShowcaseItems.map((item) => (
            <li key={item.title}>
              <Card as="article" className="flex h-full flex-col">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="accent">{sourceLabels.portfolio}</Badge>
                  <Badge variant={statusVariant[item.status]}>
                    Status: {item.status}
                  </Badge>
                </div>
                <CardTitle className="mt-3">{item.title}</CardTitle>
                <p className="mt-2 text-muted-foreground">{item.description}</p>
                <ul
                  className="mt-4 flex flex-wrap gap-2"
                  aria-label="Technologies"
                >
                  {item.tags.map((tag) => (
                    <li key={tag}>
                      <Badge>{tag}</Badge>
                    </li>
                  ))}
                </ul>
                <ul
                  className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-4 text-sm"
                  aria-label={`${item.title} links`}
                >
                  {item.links.map((link) => (
                    <li key={link.href}>
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-sm font-medium text-primary underline underline-offset-4"
                      >
                        {link.label}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="limitations"
        title="Honest limitations"
        description="What a reviewer should know before reading the code."
      >
        <ul className="list-disc space-y-2 pl-6 text-muted-foreground">
          <li>
            JSONPlaceholder is a mock API, so the API tests check response
            contracts rather than stored state.
          </li>
          <li>
            The suites test a live public site, so a content change or network
            problem can fail a run without a code change.
          </li>
          <li>
            Automated accessibility scans cover only part of what accessibility
            requires; manual testing is still needed.
          </li>
          <li>
            Planned work, such as a second API and Firefox, is listed in the
            repository roadmap.
          </li>
        </ul>
      </Section>
    </>
  );
}
