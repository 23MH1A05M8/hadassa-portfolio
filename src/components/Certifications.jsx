import { motion } from "framer-motion";
import "../styles/certifications.css";

const certifications = [
"HTML & CSS Certification - Certiport",
  "Cisco Networking Academy - JavaScript",
  "Oracle Academy - Java Foundations",
    "Oracle Academy - Database Certification",
  "MongoDB Certified Associate Developer",
  "GitHub Foundations",
];

const Certifications = () => {
  return (
    <section id="certifications">

      <div className="container">

        <h2 className="section-title gradient-text">
          Certifications
        </h2>

        <div className="certification-grid">

          {certifications.map((item, index) => (
            <motion.div
              className="certification-card glass"
              key={index}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >

              <h3>{item}</h3>

            </motion.div>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Certifications;