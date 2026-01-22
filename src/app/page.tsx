import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import LeadershipMessages from "@/components/sections/LeadershipMessages";
import Testimonials from "@/components/sections/Testimonials";
import Services from "@/components/sections/Services";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <LeadershipMessages />
      <Testimonials />
      <Services />
      <Contact />
    </>
  );
}
