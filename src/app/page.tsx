import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { WorkspaceSections } from "@/components/sections/WorkspaceSections";

export default function HomePage() {
  return (
    <div className="min-h-screen lg:flex">
      <Navbar />
      <main className="min-w-0 flex-1 overflow-x-clip">
        <Hero />
        <WorkspaceSections />
        <Footer />
      </main>
    </div>
  );
}