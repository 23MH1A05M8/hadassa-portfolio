import { TypeAnimation } from "react-type-animation";
import { motion } from "framer-motion";
import "../styles/hero.css";

const Hero = () => {
  return (
    <section id="home" className="hero">

      <div className="hero-blur-1"></div>
      <div className="hero-blur-2"></div>

      <div className="container hero-content">

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >

          <h1>
            Hi, I'm <br />
            <span className="gradient-text">
              Hadassa Kunisetty
            </span>
          </h1>

          <h2>

  <TypeAnimation
    sequence={[
      "Full Stack Developer",
      2000,

      "React Developer",
      2000,

      "Backend Developer",
      2000,

      "Problem Solver",
      2000,
    ]}
    wrapper="span"
    speed={50}
    repeat={Infinity}
  />

</h2>

          <p>
            Computer Science undergraduate passionate about
            building scalable web applications and AI-powered systems.
          </p>

          <div className="hero-buttons">

            <a href="#projects" className="primary-btn">
              View Projects
            </a>

            <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
            >
               Resume
            </a>

          </div>

        </motion.div>

      </div>
    </section>
  );
};

export default Hero;