"use client";

import { useState } from "react";
import Nav from "@/components/Nav";
import ArchitectureHero from "@/components/ArchitectureHero";
import D3CareerGraph from "@/components/D3CareerGraph";
import ProjectDetailPanel from "@/components/ProjectDetailPanel";
import Footer from "@/components/Footer";
import { CONTAINER } from "@/components/Section";

export default function ArchitecturePage() {
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  return (
    <>
      <Nav />
      <main className="flex-1">
        <ArchitectureHero />
        <section className={`${CONTAINER} py-14 sm:py-16`}>
          <D3CareerGraph onSelectProject={setSelectedProject} />
        </section>
      </main>
      <ProjectDetailPanel projectId={selectedProject} onClose={() => setSelectedProject(null)} />
      <Footer />
    </>
  );
}
