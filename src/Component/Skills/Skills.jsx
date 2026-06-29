"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import styles from "./Skills.module.css";

import { FaCode, FaPython, FaPaintBrush, FaUsers } from "react-icons/fa";

export default function Skills() {
  const skills = [
    {
      icon: <FaCode />,
      title: "Frontend Development",
      desc: "Building responsive and modern web interfaces using React, Next.js, HTML, CSS and JavaScript.",
    },
    {
      icon: <FaPython />,
      title: "Python",
      desc: "Basic to intermediate Python for logic building and problem solving.",
    },
    {
      icon: <FaPaintBrush />,
      title: "UI Design Skills",
      desc: "Creating clean, user-friendly and modern UI designs with good UX principles.",
    },
    {
      icon: <FaUsers />,
      title: "Soft Skills",
      desc: "Communication, teamwork, adaptability and problem-solving abilities.",
    },
  ];

  return (
    <section id="Skills" className={styles.section}>
      <div className="container">
        <h2 className={`text-center mb-5 ${styles.heading}`}>My Skills</h2>

        <div className="row g-4">
          {skills.map((item, index) => (
            <div className="col-md-6" key={index}>
              <div className={styles.card}>

                {/* LEFT ICON BOX */}
                <div className={styles.iconBox}>
                  {item.icon}
                </div>

                {/* RIGHT CONTENT */}
                <div className={styles.content}>
                  <h2 className={styles.title}>{item.title}</h2>
                  <p className={styles.desc}>{item.desc}</p>
                </div>

              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
