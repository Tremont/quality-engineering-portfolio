import { Container } from "@/components/layout/container";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { Stats } from "@/components/ui/stats";
import {
  industryStats,
  industryToolGroups,
  professionalSummary,
  siteConfig,
  sourceLabels,
  valueProposition,
} from "@/content/profile";

export default function Home() {
  return (
    <>
      <div className="relative isolate overflow-hidden border-b border-border">
        <div
          aria-hidden="true"
          className="bg-grid absolute inset-0 -z-10 opacity-60"
        />
        <Container className="flex flex-col-reverse gap-8 py-16 sm:py-24 md:flex-row md:items-center md:justify-between">
          <div>
            <Badge variant="info">Quality Engineering</Badge>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
              Djuan Ellis
            </h1>
            <p className="mt-4 max-w-2xl text-xl text-muted-foreground">
              {siteConfig.title}
            </p>
            <p className="mt-6 max-w-2xl text-lg">{valueProposition}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/professional-experience" size="lg">
                Professional Experience
              </Button>
              <Button href="/projects" variant="secondary" size="lg">
                Projects
              </Button>
              <Button href="/contact" variant="outline" size="lg">
                Contact
              </Button>
            </div>
          </div>
          <ProfilePhoto
            size="lg"
            priority
            className="self-start md:self-center"
          />
        </Container>
      </div>

      <Section id="summary" title="Professional summary">
        <div className="max-w-3xl space-y-4 text-lg">
          {professionalSummary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>

      <Section
        id="highlights"
        title="Verified career highlights"
        description={`${sourceLabels.industry}.`}
        className="border-t border-border bg-surface"
      >
        <Stats items={industryStats} />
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
