import React, { useEffect } from "react";
import { Hero } from "../components/home/Hero";
import { About } from "../components/home/About";
import { Countries } from "../components/home/Countries";
import { Services } from "../components/home/Services";
import { Process } from "../components/home/Process";
import { Benefits } from "../components/home/Benefits";
import { Jobs } from "../components/home/Jobs";
import { Testimonials } from "../components/home/Testimonials";
import { FAQ } from "../components/home/FAQ";
import { CTA } from "../components/home/CTA";

export const Home: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="w-full">
      <Hero />
      <About />
      <Countries />
      <Services />
      <Process />
      <Benefits />
      <Jobs />
      <Testimonials />
      <FAQ />
      <CTA />
    </div>
  );
};
