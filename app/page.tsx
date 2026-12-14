import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ExperienceHighlights from "@/components/home/ExperienceHighlights";
import AboutPreview from "@/components/home/AboutPreview";
import Skills from "@/components/home/Skills";
import Services from "@/components/home/Services";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <ExperienceHighlights />
      <AboutPreview />
      <Skills />
      <Services />
      <FeaturedProjects />
      <Process />
      <CTA />
    </div>
  );
}
