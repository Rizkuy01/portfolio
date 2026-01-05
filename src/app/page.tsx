import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Stats from "@/components/Stats";
import Projects from "@/components/Projects";
import WorkExperience from "@/components/WorkExperience";
import CTA from "@/components/CTA";
import WhyHireMe from "@/components/WhyHireMe";
import Tools from "@/components/Tools";
import Footer from "@/components/Footer";


export default function Page() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Stats />
      <Projects />
      <WorkExperience />
      <CTA />
      <WhyHireMe />
      <Tools />
      <Footer />
    </main>
  );
}
