import ScrollyCanvas from "@/components/ScrollyCanvas";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <main className="w-full min-h-screen bg-[#121212]">
      <ScrollyCanvas />
      <Projects />
    </main>
  );
}
