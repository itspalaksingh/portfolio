"use client";

import { FaCalculator, FaCoffee, FaExternalLinkAlt, FaLaptopCode } from "react-icons/fa";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "My Personal Portfolio",
    type: "Portfolio Website",
    desc: "Responsive portfolio website with profile, skills, education, internship, and contact sections.",
    icon: <FaLaptopCode />,
    className: styles.portfolioThumb,
    tech: ["Next.js", "React", "CSS"],
    link: "https://github.com/itspalaksingh",
  },
  {
    title: "Cafe Management System",
    type: "Management App",
    desc: "Cafe ordering and management interface for menu, billing, and customer order handling.",
    icon: <FaCoffee />,
    className: styles.cafeThumb,
    tech: ["Frontend", "UI", "Logic"],
    link: "https://github.com/itspalaksingh",
  },
  {
    title: "Simple Calculator",
    type: "JavaScript Tool",
    desc: "Clean calculator app for basic arithmetic operations with simple responsive layout.",
    icon: <FaCalculator />,
    className: styles.calculatorThumb,
    tech: ["HTML", "CSS", "JavaScript"],
    link: "https://github.com/itspalaksingh",
  },
];

export default function Projects() {
  return (
    <section className={styles.section} id="Projects">
      <div className="container">
        <div className={styles.headingWrap}>
          <span className={styles.kicker}>Selected Work</span>
          <h2 className={styles.heading}>My Projects</h2>
          <p>
            A few practical frontend projects where I used clean layouts,
            responsive design, and user-friendly interfaces.
          </p>
        </div>

        <div className="row g-4">
          {projects.map((project) => (
            <div className="col-lg-4 col-md-6" key={project.title}>
              <article className={styles.card}>
                <div className={styles.iconBox}>{project.icon}</div>
                <div className={styles.content}>
                  <span className={styles.projectType}>{project.type}</span>
                  <h2>{project.title}</h2>
                  <p>{project.desc}</p>
                  <div className={styles.techList}>
                    {project.tech.map((item) => (
                      <span key={item}>{item}</span>
                    ))}
                  </div>
                  <div className={styles.cardActions}>
                    <a
                      href={project.link}
                      className={styles.viewBtn}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      View More <FaExternalLinkAlt />
                    </a>
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
