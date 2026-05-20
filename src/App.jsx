// import ParticlesBackground from "./components/ParticlesBackground";
import ScrollProgress from "./components/ScrollProgress";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Achievements from "./components/Achievements";
import Certifications from "./components/Certifications";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import FloatingShapes from "./components/FloatingShapes";
import Education from "./components/Education";
import CursorGlow from "./components/CursorGlow";
import Stats from "./components/Stats";

function App() {
  return (
    <>
      {/* <ParticlesBackground /> */}
      <CursorGlow />
      <FloatingShapes />
      <ScrollProgress />
      <Navbar />
      <Hero />
      <Stats />
      <About />
      <Education />
      <Skills />
      <Achievements />
      <Certifications />
      <Projects />
      <Contact />
      <Footer />
    </>
  );
}

export default App;