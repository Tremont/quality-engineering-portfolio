import { cn } from "@/lib/cn";

export type CardVariant = "default" | "muted" | "elevated" | "outline";

const variants: Record<CardVariant, string> = {
  default: "border border-border bg-surface shadow-raised",
  muted: "border border-transparent bg-surface-muted",
  elevated: "border border-border bg-background shadow-floating",
  outline: "border border-border-strong bg-transparent",
};

export function Card({
  as: Tag = "div",
  variant = "default",
  className,
  ...props
}: {
  as?: "div" | "article";
  variant?: CardVariant;
} & React.ComponentPropsWithoutRef<"div">) {
  const Component: React.ElementType<React.ComponentPropsWithoutRef<"div">> =
    Tag;
  return (
    <Component
      {...props}
      className={cn("rounded-xl p-6", variants[variant], className)}
    />
  );
}

export function CardTitle({
  as: Tag = "h3",
  className,
  ...props
}: {
  as?: "h2" | "h3" | "h4";
} & React.ComponentPropsWithoutRef<"h3">) {
  return (
    <Tag
      {...props}
      className={cn("text-lg font-semibold tracking-tight", className)}
    />
  );
}
