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

export default function Landing() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Innovation />
        <Contact />
      </main>
      <Footer />
    </>
  );
}