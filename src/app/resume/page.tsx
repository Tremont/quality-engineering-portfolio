import { existsSync } from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  experienceItems,
  professionalSummary,
  resumeConfig,
  sourceLabels,
} from "@/content/profile";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume summary and download for Djuan Ellis.",
};

// Evaluated at build time: the download is offered only when public/resume.pdf exists.
const resumeAvailable = existsSync(
  path.join(process.cwd(), "public", resumeConfig.fileName),
);

export default function Page() {
  return (
    <>
      <PageHeader
        title="Resume"
        description="A summary of my verified experience, with a downloadable PDF when available."
        actions={
          resumeAvailable ? (
            <a
              href={resumeConfig.publicPath}
              download
              className="inline-flex h-10 items-center justify-center rounded-md border border-transparent bg-primary px-4 text-sm font-medium text-primary-foreground hover:bg-primary-hover"
            >
              Download resume (PDF)
            </a>
          ) : (
            <Button href="/contact" variant="outline">
              Contact me for a resume
            </Button>
          )
        }
      />
      {!resumeAvailable ? (
        <div className="border-b border-border">
          <p
            role="status"
            className="mx-auto max-w-5xl px-4 py-4 text-muted-foreground sm:px-6"
          >
            Resume available on request. Use the contact page to ask for a copy.
          </p>
        </div>
      ) : null}
      <Section
        id="summary"
        title="Professional summary"
        description={`${sourceLabels.industry}.`}
      >
        <div className="max-w-3xl space-y-4 text-lg">
          {professionalSummary.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </Section>
      <Section
        id="highlights"
        title="Verified highlights"
        className="border-t border-border bg-surface"
      >
        <ul className="grid gap-4 md:grid-cols-2">
          {experienceItems.map((item) => (
            <li key={item.title}>
              <Card variant="outline" className="h-full">
                <Badge variant="info">{sourceLabels[item.source]}</Badge>
                <h3 className="mt-3 font-semibold">{item.title}</h3>
                <p className="mt-1 text-muted-foreground">{item.description}</p>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
