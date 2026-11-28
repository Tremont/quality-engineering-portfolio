import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";
import { Section } from "@/components/sections/section";
import { Card, CardTitle } from "@/components/ui/card";
import { contactLinks } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: "Ways to get in touch with Djuan Ellis.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        title="Contact"
        description="I am open to conversations about quality engineering and test automation roles."
      />
      <Section id="links" title="Links">
        <ul className="grid gap-4 md:grid-cols-2">
          {contactLinks.map((link) => (
            <li key={link.href}>
              <Card className="h-full">
                <CardTitle>{link.label}</CardTitle>
                <p className="mt-2 text-muted-foreground">{link.detail}</p>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-block rounded-sm font-medium text-primary underline underline-offset-4"
                >
                  {link.href.replace("https://", "")}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </Card>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
