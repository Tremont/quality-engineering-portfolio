import { cn } from "@/lib/cn";

export type BadgeVariant = "neutral" | "info" | "accent" | "success";

const variants: Record<BadgeVariant, string> = {
  neutral: "border-border-strong bg-surface-muted text-foreground",
  info: "border-primary bg-transparent text-primary",
  accent: "border-accent bg-transparent text-accent",
  success: "border-success bg-transparent text-success",
};

export function Badge({
  variant = "neutral",
  className,
  ...props
}: { variant?: BadgeVariant } & React.ComponentPropsWithoutRef<"span">) {
  return (
    <span
      {...props}
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-xs font-medium",
        variants[variant],
        className,
      )}
    />
  );
}
