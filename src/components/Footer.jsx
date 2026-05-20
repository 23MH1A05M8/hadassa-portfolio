import {
  FaGithub,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaArrowRight,
} from "react-icons/fa";

import "../styles/footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="container footer-grid">

        {/* About */}

        <div className="footer-section">

          <h2>About</h2>

          <p>
            Always exploring new technologies,
            sharpening coding skills, and growing
            through hands-on projects.
          </p>

          <div className="footer-socials">

            <a
              href="https://github.com/23MH1A05M8"
              target="_blank"
              rel="noreferrer"
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/hadassa-kunisetty-32b17a2b5/"
              target="_blank"
              rel="noreferrer"
            >
              <FaLinkedin />
            </a>

            <a href="mailto:hadassakunisetty1608@gmail.com">
              <FaEnvelope />
            </a>

          </div>

        </div>

        {/* Links */}

        <div className="footer-section">

          <h2>Links</h2>

          <ul className="footer-links">

            <li>
              <a href="#home">
                <FaArrowRight /> Home
              </a>
            </li>

            <li>
              <a href="#about">
                <FaArrowRight /> About
              </a>
            </li>

            <li>
              <a href="#projects">
                <FaArrowRight /> Projects
              </a>
            </li>

            <li>
              <a href="#contact">
                <FaArrowRight /> Contact
              </a>
            </li>

          </ul>

        </div>

        {/* Contact */}

        <div className="footer-section">

          <h2>Have a Question?</h2>

          <div className="footer-contact">

            <p>
              <FaPhone />
              <span>
                +91 9392895152
              </span>
            </p>

            <p>
              <FaEnvelope />
              <span>
                hadassakunisetty1608@gmail.com
              </span>
            </p>

          </div>

        </div>

      </div>

      {/* Bottom */}

      <div className="footer-bottom">

        <p>
          © 2026 Hadassa Kunisetty. All Rights Reserved.
        </p>

      </div>

    </footer>
  );
};

export default Footer;