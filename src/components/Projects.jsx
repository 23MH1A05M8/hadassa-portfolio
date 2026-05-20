import { motion } from "framer-motion";
import {
  FaGithub,
} from "react-icons/fa";

import "../styles/projects.css";

const projects = [
  {
    title: "JOBLENS",
    description:
      "AI-powered campus placement and drive management system with resume analysis, fake job detection, chatbot support, placement analytics, and job-fit scoring.",
    tech: [
      "React.js",
      "Node.js",
      "Express.js",
      "MongoDB",
    ],
    github: "https://github.com/23MH1A05M8/Joblens",
  },

  {
    title: "Library Management System API",
    description:
      "RESTful API system for managing books, members, transactions, overdue tracking, and fine calculations.",
    tech: [
      "Node.js",
      "Express.js",
      "MySQL",
      "Sequelize ORM",
    ],
    github: "#",
  },

  {
    title: "Budget Buddy",
    description:
      "Responsive finance management application for tracking expenses, savings goals, and financial analytics.",
    tech: [
      "HTML",
      "CSS",
      "JavaScript",
    ],
    github: "#",
  },
];

const Projects = () => {
  return (
    <section id="projects">

      <div className="container">

        <h2 className="section-title gradient-text">
          Featured Projects
        </h2>

        <div className="projects-grid">

          {projects.map((project, index) => (
            <motion.div
              className="project-card glass"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <div className="project-content">

                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <div className="tech-stack">

                  {project.tech.map((tech, i) => (
                    <span key={i}>
                      {tech}
                    </span>
                  ))}

                </div>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-btn"
                >

                  <FaGithub />

                  View Project

                </a>

              </div>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Projects;