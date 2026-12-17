"use client";
import { useState } from "react";
import { TopBar } from "@/components/TopBar";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { ProblemSolution } from "@/components/ProblemSolution";
import { ToolsGrid } from "@/components/ToolsGrid";
import { Workbench } from "@/components/Workbench";
import { HowItWorks } from "@/components/HowItWorks";
import { Personas } from "@/components/Personas";
import { FinalCTA } from "@/components/FinalCTA";
import { Footer } from "@/components/Footer";
import { AssistantDrawer } from "@/components/AssistantDrawer";

export default function Home() {
  const [assistantOpen, setAssistantOpen] = useState(false);
  const [activeTool, setActiveTool] = useState("merge");

  return (
    <>
      <TopBar onAssistant={() => setAssistantOpen(true)} />
      <main>
        <Hero />
        <Marquee />
        <ProblemSolution />
        <ToolsGrid onPick={(t) => { setActiveTool(t); document.getElementById("workbench")?.scrollIntoView({ behavior: "smooth" }); }} />
        <section id="workbench"><Workbench activeTool={activeTool} setActiveTool={setActiveTool} /></section>
        <HowItWorks />
        <Personas />
        <FinalCTA />
      </main>
      <Footer />
      <AssistantDrawer open={assistantOpen} onClose={() => setAssistantOpen(false)} context={{ activeTool }} />
    </>
  );
}
