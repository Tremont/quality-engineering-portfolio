import type { Metadata } from "next";
import { PageHeader } from "@/components/sections/page-header";

export const metadata: Metadata = { title: "Professional Experience" };

export default function Page() {
  return <PageHeader title="Professional Experience" />;
}
