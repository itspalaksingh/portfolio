"use client";

import Link from "next/link";
import {
  FaArrowRight,
  FaBriefcase,
  FaGraduationCap,
  FaHome,
  FaLayerGroup,
  FaQuestionCircle,
  FaRegEnvelope,
  FaUser,
} from "react-icons/fa";
import { MdDesignServices, MdMap } from "react-icons/md";
import styles from "./SiteMap.module.css";

const sitemapGroups = [
  {
    title: "Start Here",
    icon: <FaHome />,
    description: "Main entry points for learning about Palak and the portfolio.",
    links: [
      { label: "Home", href: "/", route: "Main", note: "Hero, highlights, and full one-page overview" },
      { label: "About", href: "/about", route: "Profile", note: "Profile, background, and personal introduction" },
    ],
  },
  {
    title: "Work & Skills",
    icon: <MdDesignServices />,
    description: "Explore practical skills, selected work, and professional experience.",
    links: [
      { label: "Skills", href: "/skills", route: "Expertise", note: "Frontend, design, and development abilities" },
      { label: "Projects", href: "/projects", route: "Work", note: "Portfolio website, cafe system, and calculator" },
      { label: "Internship", href: "/internship", route: "Experience", note: "Training, experience, and learning outcomes" },
    ],
  },
  {
    title: "Learning Path",
    icon: <FaGraduationCap />,
    description: "Academic information and supporting details about the journey.",
    links: [
      { label: "Education", href: "/education", route: "Academics", note: "Schooling, qualifications, and achievements" },
      { label: "FAQ", href: "/faq", route: "Help", note: "Common questions about services and workflow" },
    ],
  },
  {
    title: "Connect",
    icon: <FaRegEnvelope />,
    description: "Ways to get in touch or move directly to a conversation.",
    links: [
      { label: "Contact", href: "/contact", route: "Message", note: "Phone, email, address, and message form" },
      { label: "Hire Me", href: "/#Contact", route: "Action", note: "Jump directly to the homepage contact section" },
    ],
  },
];

const quickStats = [
  { label: "Core Pages", value: "8", icon: <FaLayerGroup /> },
  { label: "Profile Areas", value: "4", icon: <FaUser /> },
  { label: "Help Section", value: "FAQ", icon: <FaQuestionCircle /> },
  { label: "Contact Route", value: "Live", icon: <FaBriefcase /> },
];

export default function SiteMap() {
  return (
    <section className={styles.section}>
      <div className="container">
        <div className={styles.heroPanel}>
          <div className={styles.intro}>
            <span className={styles.kicker}>
              <MdMap /> Website Guide
            </span>
            <h1>Explore Palak&apos;s portfolio with a clear path.</h1>
            <p>
              A polished guide to every important page, organized around the
              portfolio story: profile, experience, skills, projects, education,
              support, and contact.
            </p>
            <div className={styles.heroActions}>
              <a
                href="https://github.com/itspalaksingh"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Projects <FaArrowRight />
              </a>
              <Link href="/contact">Contact Palak</Link>
            </div>
          </div>

          <div className={styles.previewCard} aria-label="Portfolio route preview">
            <span className={styles.previewLabel}>Portfolio Flow</span>
            <div className={styles.flowLine}>
              <span>Home</span>
              <span>Skills</span>
              <span>Projects</span>
              <span>Contact</span>
            </div>
            <p>Designed for quick scanning, smooth navigation, and a professional first impression.</p>
          </div>
        </div>

        <div className={styles.statsGrid}>
          {quickStats.map((item) => (
            <div className={styles.stat} key={item.label}>
              <span>{item.icon}</span>
              <strong>{item.value}</strong>
              <p>{item.label}</p>
            </div>
          ))}
        </div>

        <div className={styles.mapGrid}>
          {sitemapGroups.map((group, index) => (
            <article className={styles.group} key={group.title}>
              <div className={styles.groupHeader}>
                <span className={styles.groupIcon}>{group.icon}</span>
                <div>
                  <span className={styles.step}>0{index + 1}</span>
                  <h2>{group.title}</h2>
                  <p>{group.description}</p>
                </div>
              </div>

              <ul>
                {group.links.map((link) => (
                  <li key={link.href}>
                    <span className={styles.routeBadge}>{link.route}</span>
                    <Link href={link.href}>
                      {link.label}
                      <FaArrowRight />
                    </Link>
                    <span>{link.note}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className={styles.ctaBand}>
          <div>
            <span>Ready to collaborate?</span>
            <h2>Start from the right page and reach out with confidence.</h2>
          </div>
          <Link href="/contact">
            Open Contact Page <FaArrowRight />
          </Link>
        </div>
      </div>
    </section>
  );
}
