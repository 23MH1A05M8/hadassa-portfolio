import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import "../styles/stats.css";

const Stats = () => {

  const finalStats = [
    {
      number: 300,
      suffix: "+",
      title: "LeetCode",
    },

    {
      number: 330,
      suffix: "+",
      title: "CodeChef",
    },

    {
      number: 100,
      suffix: "+",
      title: "GFG",
    },

    {
      number: 3,
      suffix: "+",
      title: "Projects",
    },
  ];

  const [counts, setCounts] =
    useState([0, 0, 0, 0]);

  useEffect(() => {

    const intervals = finalStats.map(
      (item, index) => {

        return setInterval(() => {

          setCounts((prev) => {

            const updated = [...prev];

            if (
              updated[index] < item.number
            ) {

              updated[index] += Math.ceil(
                item.number / 50
              );

              if (
                updated[index] > item.number
              ) {

                updated[index] =
                  item.number;
              }
            }

            return updated;
          });

        }, 40);

      }
    );

    return () =>
      intervals.forEach(clearInterval);

  }, []);

  return (
    <section id="stats">

      <div className="container">

        <div className="stats-grid">

          {finalStats.map((item, index) => (

            <motion.div
              className="stats-card glass"
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
              }}
            >

              <h2>

                {counts[index]}

                {item.suffix}

              </h2>

              <p>{item.title}</p>

            </motion.div>

          ))}

        </div>

      </div>

    </section>
  );
};

export default Stats;