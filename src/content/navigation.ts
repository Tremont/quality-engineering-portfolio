export type NavItem = { label: string; href: string };

export const navItems: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Professional Experience", href: "/professional-experience" },
  { label: "Skills", href: "/skills" },
  { label: "Projects", href: "/projects" },
  { label: "AI Engineering", href: "/ai-engineering" },
  { label: "Automation Showcase", href: "/automation-showcase" },
  { label: "Resume", href: "/resume" },
  { label: "Contact", href: "/contact" },
];

export function isActivePath(pathname: string, href: string) {
  return href === "/"
    ? pathname === "/"
    : pathname === href || pathname.startsWith(`${href}/`);
}
