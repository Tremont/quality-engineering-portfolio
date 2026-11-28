import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardTitle } from "@/components/ui/card";
import { Experience } from "@/components/ui/experience";
import { Stats } from "@/components/ui/stats";
import { Timeline } from "@/components/ui/timeline";
import { industryStats } from "@/content/profile";

export const metadata: Metadata = {
  title: "Design System",
  robots: { index: false, follow: false },
};

const swatches = [
  ["background", "bg-background"],
  ["surface", "bg-surface"],
  ["surface-muted", "bg-surface-muted"],
  ["border-strong", "bg-border-strong"],
  ["primary", "bg-primary"],
  ["accent", "bg-accent"],
  ["success", "bg-success"],
  ["foreground", "bg-foreground"],
] as const;

const typeScale = [
  ["text-5xl", "text-5xl"],
  ["text-4xl", "text-4xl"],
  ["text-3xl", "text-3xl"],
  ["text-2xl", "text-2xl"],
  ["text-xl", "text-xl"],
  ["text-lg", "text-lg"],
  ["text-base", "text-base"],
  ["text-sm", "text-sm"],
  ["text-xs", "text-xs"],
] as const;

export default function DesignSystemPage() {
  return (
    <>
      <PageHeader
        title="Design System"
        description="Tokens and components used across the site."
      />

      <Section id="colors" title="Color tokens">
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map(([name, cls]) => (
            <li key={name}>
              <div
                className={`h-16 rounded-lg border border-border-strong ${cls}`}
                aria-hidden="true"
              />
              <p className="mt-2 font-mono text-sm">{name}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="typography"
        title="Typography scale"
        className="border-t border-border"
      >
        <ul className="space-y-3">
          {typeScale.map(([name, cls]) => (
            <li key={name} className="flex items-baseline gap-4">
              <span className="w-24 shrink-0 font-mono text-sm text-muted-foreground">
                {name}
              </span>
              <span className={cls}>Quality Engineering</span>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        id="radius-elevation"
        title="Radius and elevation"
        className="border-t border-border"
      >
        <ul className="grid gap-4 sm:grid-cols-3">
          {(
            [
              ["rounded-md / shadow-raised", "rounded-md shadow-raised"],
              ["rounded-lg / shadow-floating", "rounded-lg shadow-floating"],
              ["rounded-xl / shadow-overlay", "rounded-xl shadow-overlay"],
            ] as const
          ).map(([name, cls]) => (
            <li
              key={name}
              className={`border border-border bg-background p-6 font-mono text-sm ${cls}`}
            >
              {name}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="buttons" title="Buttons" className="border-t border-border">
        <div className="flex flex-wrap items-center gap-3">
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button disabled>Disabled</Button>
          <Button href="/design-system" size="sm">
            Link, small
          </Button>
          <Button size="lg">Large</Button>
        </div>
      </Section>

      <Section id="cards" title="Cards" className="border-t border-border">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {(["default", "muted", "elevated", "outline"] as const).map((v) => (
            <Card key={v} variant={v}>
              <CardTitle>{v}</CardTitle>
              <p className="mt-2 text-sm text-muted-foreground">Card variant</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section id="badges" title="Badges" className="border-t border-border">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge variant="info">Info</Badge>
          <Badge variant="accent">Accent</Badge>
          <Badge variant="success">Success</Badge>
        </div>
      </Section>

      <Section
        id="stats"
        title="Stats"
        description="Prior industry experience."
        className="border-t border-border"
      >
        <Stats items={industryStats} />
      </Section>

      <Section
        id="experience"
        title="Experience"
        className="border-t border-border"
      >
        <div className="grid gap-4 md:grid-cols-2">
          <Experience
            source="industry"
            title="Playwright smoke tests"
            description="Smoke tests supporting CI/CD validation."
            tags={["Playwright", "CI/CD"]}
          />
          <Experience
            source="portfolio"
            title="Playwright smoke and accessibility checks"
            description="Run on every pull request to develop and main."
            tags={["Playwright", "GitHub Actions"]}
          />
        </div>
      </Section>

      <Section
        id="timeline"
        title="Timeline"
        description="This portfolio's delivery flow."
        className="border-t border-border"
      >
        <Timeline
          label="Branch flow"
          items={[
            { title: "feature/*", description: "Active development." },
            { title: "develop", description: "Integration branch." },
            {
              title: "main",
              description:
                "Production-ready code only; the only branch that deploys.",
            },
          ]}
        />
      </Section>
    </>
  );
}
