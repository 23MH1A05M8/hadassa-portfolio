import { motion } from "framer-motion";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa";

import {
  SiLeetcode,
  SiCodechef,
  SiGeeksforgeeks,
  SiHackerrank,
} from "react-icons/si";

import "../styles/achievements.css";

const profiles = [
  
  {
    icon: <SiLeetcode />,
    name: "LeetCode",
    username: "@adarshakunisetty1608",
    link: "https://leetcode.com/u/adarshakunisetty1608/",
  },

  {
    icon: <SiCodechef />,
    name: "CodeChef",
    username: "@hadassa_16",
    link: "https://www.codechef.com/users/hadassa_16",
  },

  {
    icon: <SiGeeksforgeeks />,
    name: "GeeksforGeeks",
    username: "@adarshakuniy5xf",
    link: "https://www.geeksforgeeks.org/profile/adarshakuniy5xf",
  },

  {
    icon: <SiHackerrank />,
    name: "HackerRank",
    username: "@adarshakunisett2",
    link: "https://www.hackerrank.com/profile/adarshakunisett2",
  },
  {
    icon: <FaGithub />,
    name: "GitHub",
    username: "@23MH1A05M8",
    link: "https://github.com/23MH1A05M8",
  },

  {
    icon: <FaLinkedin />,
    name: "LinkedIn",
    username: "@hadassa-kunisetty",
    link: "https://www.linkedin.com/in/hadassa-kunisetty-32b17a2b5/",
  },
];

const Achievements = () => {
  return (
    <section id="achievements">

      <div className="container">

        <h2 className="section-title gradient-text">
          Profiles & Platforms
        </h2>

        <div className="profiles-grid">

          {profiles.map((profile, index) => (
            <motion.a
              href={profile.link}
              target="_blank"
              rel="noreferrer"
              className="profile-card glass"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
            >

              <div className="profile-icon">
                {profile.icon}
              </div>

              <h3>{profile.name}</h3>

              <p>{profile.username}</p>

            </motion.a>
          ))}

        </div>

      </div>

    </section>
  );
};

export default Achievements;