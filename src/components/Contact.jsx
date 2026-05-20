import { motion } from "framer-motion";

import {
  FaEnvelope,
  FaPhone,
  FaMapMarkerAlt,
} from "react-icons/fa";

import "../styles/contact.css";

const Contact = () => {
  return (
    <section id="contact">

      <div className="container contact-wrapper">

        {/* Left Side */}

        <motion.div
          className="contact-left"
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          <h2 className="gradient-text">
            Let's Connect
          </h2>

          <p>
            I’m always open to discussing new projects,
            internship opportunities, collaborations,
            and innovative ideas in web development
            and software engineering.
          </p>

        </motion.div>

        {/* Right Side */}

        <motion.div
          className="contact-right"
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >

          <div className="contact-box glass">

            <FaEnvelope />

            <div>

              <h3>Email</h3>

              <span>
                hadassakunisetty1608@gmail.com
              </span>

            </div>

          </div>

          <div className="contact-box glass">

            <FaPhone />

            <div>

              <h3>Phone</h3>

              <span>
                +91 9392895152
              </span>

            </div>

          </div>

          <div className="contact-box glass">

            <FaMapMarkerAlt />

            <div>

              <h3>Location</h3>

              <span>
                Andhra Pradesh, India
              </span>

            </div>

          </div>

        </motion.div>

      </div>

    </section>
  );
};

export default Contact;