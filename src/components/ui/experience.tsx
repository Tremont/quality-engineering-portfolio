import { Badge } from "@/components/ui/badge";
import { Card, CardTitle } from "@/components/ui/card";
import { sourceLabels, type ExperienceSource } from "@/content/profile";

export type ExperienceItemProps = {
  title: string;
  source: ExperienceSource;
  description?: string;
  tags?: string[];
};

export function Experience({
  title,
  source,
  description,
  tags,
}: ExperienceItemProps) {
  return (
    <Card as="article">
      <Badge variant={source === "industry" ? "info" : "accent"}>
        {sourceLabels[source]}
      </Badge>
      <CardTitle className="mt-3">{title}</CardTitle>
      {description ? (
        <p className="mt-2 text-muted-foreground">{description}</p>
      ) : null}
      {tags?.length ? (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Tags">
          {tags.map((tag) => (
            <li key={tag}>
              <Badge>{tag}</Badge>
            </li>
          ))}
        </ul>
      ) : null}
    </Card>
  );
}
