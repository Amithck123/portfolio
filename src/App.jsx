import Loader from "./components/Loader/Loader";
import ScrollProgress from "./components/ScrollProgress/ScrollProgress";
import AnimatedBackground from "./components/AnimatedBackground/AnimatedBackground";
import CursorGlow from "./components/CursorGlow/CursorGlow";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Experience from "./components/Experience/Experience";
import Education from "./components/Education/Education";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import ThemeToggle from "./components/ThemeToggle/ThemeToggle";

export default function App() {
  return (
    <>
      <Loader />
      <ScrollProgress />
      <AnimatedBackground />
      <CursorGlow />

     <>
  <Navbar />
  <Hero />
  <About />
</>
      <Skills />
      <Experience />
      <Education />
      <Projects />
      <Contact />
      <Footer />

      <ThemeToggle />
    </>
  );
}