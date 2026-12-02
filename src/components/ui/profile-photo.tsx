import Image from "next/image";
import { cn } from "@/lib/cn";
import { profileImage } from "@/content/profile";

const sizes = {
  md: "size-24",
  lg: "size-28 sm:size-36",
};

export function ProfilePhoto({
  size = "md",
  priority = false,
  className,
}: {
  size?: keyof typeof sizes;
  priority?: boolean;
  className?: string;
}) {
  return (
    <Image
      src={profileImage.src}
      alt={profileImage.alt}
      width={profileImage.width}
      height={profileImage.height}
      priority={priority}
      sizes="(min-width: 640px) 144px, 112px"
      className={cn(
        "shrink-0 rounded-full border border-border-strong object-cover object-top shadow-raised",
        sizes[size],
        className,
      )}
    />
  );
}
