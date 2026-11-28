import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "AI Engineering" };

export default function Page() {
  return <PageHeader title="AI Engineering" />;
}
