import { ThemeToggle } from "@/components/layout/theme-toggle";

export default function Home() {
  return (
    <>
      <header className="flex items-center justify-between p-6">
        <span className="font-semibold">djuan.dev</span>
        <ThemeToggle />
      </header>
      <main id="main" className="flex-1 p-6">
        <h1 className="text-3xl font-bold">Quality Engineering Portfolio</h1>
        <p className="mt-4">Site under construction.</p>
      </main>
    </>
  );
}
