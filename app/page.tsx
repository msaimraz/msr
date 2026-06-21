import Hero from "@/components/home/Hero";
import Skills from "@/components/home/Skills";
import Services from "@/components/home/Services";
import FeaturedProjects from "@/components/home/FeaturedProjects";
import Process from "@/components/home/Process";
import CTA from "@/components/home/CTA";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Skills />
      <Services />
      <FeaturedProjects />
      <Process />
      <CTA />
    </div>
  );
}
