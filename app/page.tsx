import { Hero } from "@/components/hero";
import { TechStack } from "@/components/tech-stack";

export default function Home() {
  return (
    <main className="relative flex flex-col items-center justify-center">
      <Hero />
      <TechStack />
    </main>
  );
}
