import { Hero } from "@/components/hero/Hero";
import { Dashboard } from "@/components/dashboard/Dashboard";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col overflow-hidden bg-background">
      <Hero />
      <div className="relative">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background to-background pointer-events-none z-10 h-32 -top-32" />
        <Dashboard />
      </div>
    </main>
  );
}
