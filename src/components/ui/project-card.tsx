import { Badge, type BadgeVariant } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import {
  sourceLabels,
  type Project,
  type ProjectStatus,
} from "@/content/profile";

const statusVariant: Record<ProjectStatus, BadgeVariant> = {
  Built: "success",
  "In progress": "info",
  Planned: "neutral",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card as="article" className="flex h-full flex-col">
      <div className="flex flex-wrap gap-2">
        <Badge variant="accent">{sourceLabels[project.source]}</Badge>
        <Badge variant={statusVariant[project.status]}>
          Status: {project.status}
        </Badge>
      </div>
      <CardTitle className="mt-3">{project.title}</CardTitle>
      <p className="mt-2 text-muted-foreground">{project.description}</p>
      <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
        {project.tags.map((tag) => (
          <li key={tag}>
            <Badge>{tag}</Badge>
          </li>
        ))}
      </ul>
      {project.links.length ? (
        <ul
          className="mt-auto flex flex-wrap gap-x-4 gap-y-2 pt-4 text-sm"
          aria-label={`${project.title} links`}
        >
          {project.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-sm font-medium text-primary underline underline-offset-4"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}
