"use client";

import {
  Navigation,
  Hero,
  ProblemStatement,
  Features,
  AIKnowledge,
  ARVR,
  VideoIntelligence,
  QRSupport,
  Enterprise,
  Analytics,
  CTA,
  Footer,
} from "@/components/sections";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <ProblemStatement />
        <Features />
        <AIKnowledge />
        <ARVR />
        <VideoIntelligence />
        <QRSupport />
        <Enterprise />
        <Analytics />
        <CTA />
      </main>
      
    </>
  );
}
