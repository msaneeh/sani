// pages/Landing.tsx
import Navbar from "../components/landing/Navbar";
import Hero from "../components/landing/Hero";
import About from "../components/landing/About";
import Projects from "../components/landing/Projects";
import Experience from "../components/landing/Experience";
import Skills from "../components/landing/Skills";
import Contact from "../components/landing/Contact";
import Footer from "../components/landing/Footer";
import Innovation from "../components/landing/Innovation";

import AnimatedSection from "../components/AnimatedSection";

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <AnimatedSection><Hero /></AnimatedSection>
        <AnimatedSection delay={0.1}><About /></AnimatedSection>
        <AnimatedSection delay={0.1}><Projects /></AnimatedSection>
        <AnimatedSection delay={0.1}><Experience /></AnimatedSection>
        <AnimatedSection delay={0.1}><Skills /></AnimatedSection>
        <AnimatedSection delay={0.1}><Innovation /></AnimatedSection>
        <AnimatedSection delay={0.1}><Contact /></AnimatedSection>
      </main>
      <Footer />
    </>
  );
}