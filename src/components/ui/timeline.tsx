export type TimelineItem = { title: string; description?: string };

export function Timeline({
  items,
  label,
}: {
  items: TimelineItem[];
  label: string;
}) {
  return (
    <ol
      aria-label={label}
      className="relative space-y-8 border-l-2 border-border-strong pl-6"
    >
      {items.map((item) => (
        <li key={item.title} className="relative">
          <span
            aria-hidden="true"
            className="absolute -left-[1.9rem] top-1.5 size-3 rounded-full border-2 border-primary bg-background"
          />
          <h3 className="font-semibold">{item.title}</h3>
          {item.description ? (
            <p className="mt-1 text-muted-foreground">{item.description}</p>
          ) : null}
        </li>
      ))}
    </ol>
  );
}
