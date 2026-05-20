import { motion } from "framer-motion";
import "../styles/about.css";
import profile from "../assets/profile.png";

const About = () => {
  return (
    <section id="about">

      <div className="container">

        <motion.div
          className="about-wrapper"
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >

          {/* LEFT IMAGE */}

          <div className="about-image glass">

            <img src={profile} alt="Hadassa" />

          </div>

          {/* RIGHT CONTENT */}

          <div className="about-content glass">

            <h2 className="gradient-text">
              About Me
            </h2>

            <p>
              I am a passionate Computer Science undergraduate
              with strong foundations in Data Structures,
              OOPS, DBMS, and Full Stack Development.
            </p>

            <p>
              I specialize in building scalable and responsive
              web applications using React.js, Node.js,
              Express.js, MySQL, and MongoDB.
            </p>

            <p>
              I enjoy solving real-world problems through technology
              and have solved 300+ problems on LeetCode,
              330+ problems on CodeChef,
              and 100+ problems on GeeksforGeeks.
            </p>

            <p>
              I am also passionate about AI-powered applications,
              backend systems, and creating user-friendly interfaces.
            </p>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default About;