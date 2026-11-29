import { cn } from "@/lib/cn";

export type Stat = { value: string; label: string };

export function Stats({
  items,
  className,
}: {
  items: Stat[];
  className?: string;
}) {
  return (
    <dl className={cn("grid gap-4 sm:grid-cols-3", className)}>
      {items.map((item) => (
        <div
          key={item.label}
          className="flex flex-col-reverse rounded-xl border border-border bg-surface p-6 shadow-raised"
        >
          <dt className="mt-2 text-sm text-muted-foreground">{item.label}</dt>
          <dd className="text-4xl font-semibold tracking-tight text-primary">
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
