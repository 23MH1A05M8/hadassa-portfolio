import { motion } from "framer-motion";

import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaJava,
  FaDatabase,
    FaDocker,
    FaCode,
} from "react-icons/fa";

import {
  SiExpress,
  SiMongodb,
  SiPostman,
  SiJenkins,
//   SiVisualstudiocode,
  SiCplusplus,
  SiC,
} from "react-icons/si";

import "../styles/skills.css";

const skills = [
  { icon: <FaHtml5 />, name: "HTML5" },
  { icon: <FaCss3Alt />, name: "CSS3" },
  { icon: <FaJs />, name: "JavaScript" },
  { icon: <FaReact />, name: "React.js" },
  { icon: <FaNodeJs />, name: "Node.js" },
  { icon: <SiExpress />, name: "Express.js" },
  { icon: <SiMongodb />, name: "MongoDB" },
  { icon: <FaDatabase />, name: "MySQL" },
  { icon: <SiC />, name: "C" },
  { icon: <SiCplusplus />, name: "C++" },
  { icon: <FaJava />, name: "Java" },
  { icon: <FaGitAlt />, name: "Git" },
  { icon: <FaGithub />, name: "GitHub" },
  { icon: <FaDocker />, name: "Docker" },
  { icon: <SiJenkins />, name: "Jenkins" },
  { icon: <SiPostman />, name: "Postman" },
//   { icon: <SiVisualstudiocode />, name: "VS Code" },
// { icon: "💻", name: "VS Code" },
{ icon: <FaCode />, name: "VS Code" },
];

const Skills = () => {
  return (
    <section id="skills">

      <div className="container">

        <h2 className="section-title gradient-text">
          Skills
        </h2>

        <div className="skills-grid">

          {skills.map((skill, index) => (
            <motion.div
              className="skill-card glass border-glow"
              key={index}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: index * 0.05,
              }}
            >

              <div className="skill-icon">
                {skill.icon}
              </div>

              <h3>{skill.name}</h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Skills;