import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { ScrollProgress } from "@/components/motion/ScrollProgress";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { TrustStrip } from "@/components/sections/TrustStrip";

export default function Home() {
  return (
    <div className="bg-stark-white text-pitch-black relative overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Services />
        <CaseStudies />
        <Process />
        <TrustStrip />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
