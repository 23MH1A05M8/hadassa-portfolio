import { motion } from "framer-motion";

import "../styles/education.css";

const educationData = [
  {
    year: "2023 - Present",
    title: "B.Tech in Computer Science and Engineering",
    institute:
      "Aditya College of Engineering And Technology",
    score: "CGPA: 9.06",
  },

  {
    year: "2021 - 2023",
    title: "Intermediate (MPC)",
    institute: "Mother Junior College",
    score: "GPA: 9.67",
  },
  {
    year: "2020 - 2021",
    title: "Secondary School Education (10th Class)",
    institute: "Z.P High School",
    score: "Marks: 477",
  },
];

const Education = () => {
  return (
    <section id="education">

      <div className="container">

        <h2 className="section-title gradient-text">
          Education
        </h2>

        <div className="education-timeline">

          {educationData.map((item, index) => (
            <motion.div
              className="education-card glass"
              key={index}
              initial={{ opacity: 0, x: -60 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <span className="education-year">
                {item.year}
              </span>

              <h3>{item.title}</h3>

              <h4>{item.institute}</h4>

              <p>{item.score}</p>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Education;