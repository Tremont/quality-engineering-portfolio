import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-primary-foreground hover:bg-primary-hover border border-transparent",
  secondary:
    "bg-surface-muted text-foreground hover:bg-border border border-transparent",
  outline:
    "border border-border-strong bg-transparent text-foreground hover:bg-surface-muted",
  ghost:
    "border border-transparent bg-transparent text-foreground hover:bg-surface-muted",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-8 px-3 text-sm",
  md: "h-10 px-4 text-sm",
  lg: "h-12 px-6 text-base",
};

export function buttonStyles({
  variant = "primary",
  size = "md",
  className,
}: {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
} = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className,
  );
}

type Common = { variant?: ButtonVariant; size?: ButtonSize };

type ButtonAsButton = Common &
  ComponentPropsWithoutRef<"button"> & { href?: undefined };
type ButtonAsLink = Common &
  Omit<ComponentPropsWithoutRef<typeof Link>, "href"> & { href: string };

export function Button(props: ButtonAsButton | ButtonAsLink) {
  if (props.href !== undefined) {
    const { variant, size, className, ...rest } = props;
    return (
      <Link {...rest} className={buttonStyles({ variant, size, className })} />
    );
  }
  const { variant, size, className, type = "button", ...rest } = props;
  return (
    <button
      {...rest}
      type={type}
      className={buttonStyles({ variant, size, className })}
    />
  );
}
