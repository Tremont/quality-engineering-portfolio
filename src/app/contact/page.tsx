import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { ProfilePhoto } from "@/components/ui/profile-photo";
import { contactLinks, contactLocation } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ways to get in touch with Djuan Ellis.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="I am open to conversations about quality engineering roles spanning manual and automated testing."
        eyebrow={<ProfilePhoto size="md" priority />}
        actions={<Badge variant="neutral">{contactLocation}</Badge>}
      />
      <Section id="links" title="Links">
        <ul className="grid gap-4 md:grid-cols-2">
          {contactLinks.map((link) => {
            const external = link.href.startsWith("https://");
            return (
              <li key={link.href}>
                <Card className="h-full">
                  <CardTitle>{link.label}</CardTitle>
                  <p className="mt-2 text-muted-foreground">{link.detail}</p>
                  <a
                    href={link.href}
                    {...(external
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="mt-4 inline-block rounded-sm font-medium text-primary underline underline-offset-4"
                  >
                    {link.display}
                    {external ? (
                      <span className="sr-only"> (opens in a new tab)</span>
                    ) : null}
                  </a>
                </Card>
              </li>
            );
          })}
        </ul>
      </Section>
    </>
  );
}
