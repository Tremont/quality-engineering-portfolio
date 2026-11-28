import { Container } from "@/components/layout/container";
import { cn } from "@/lib/cn";

export function Section({
  id,
  title,
  description,
  children,
  className,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const headingId = `${id}-heading`;
  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className={cn("py-12", className)}
    >
      <Container>
        <h2 id={headingId} className="text-2xl font-semibold tracking-tight">
          {title}
        </h2>
        {description ? (
          <p className="mt-2 max-w-2xl text-muted-foreground">{description}</p>
        ) : null}
        <div className="mt-8">{children}</div>
      </Container>
    </section>
  );
}
