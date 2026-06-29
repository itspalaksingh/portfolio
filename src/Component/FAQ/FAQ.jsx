"use client";

import { FaChevronDown } from "react-icons/fa";
import styles from "./FAQ.module.css";

const faqs = [
  {
    question: "What kind of websites do you build?",
    answer:
      "I build responsive portfolio, business, landing page, and frontend web interfaces using React, Next.js, HTML, CSS, and JavaScript.",
  },
  {
    question: "Which area are you currently focused on?",
    answer:
      "My current focus is frontend development, UI/UX design, animations, and improving my skills toward becoming a full stack developer.",
  },
  {
    question: "Can you work on college or small business projects?",
    answer:
      "Yes, I can create clean and user-friendly websites for academic projects, personal portfolios, and small business needs.",
  },
  {
    question: "How can someone contact you for work?",
    answer:
      "The contact section has my email, phone number, address details, and a form where project requirements can be shared directly.",
  },
];

export default function FAQ() {
  return (
    <section className={styles.section} id="FAQ">
      <div className="container">
        <div className={styles.headingWrap}>
          <span className={styles.kicker}>Quick Answers</span>
          <h2 className={styles.heading}>FAQ</h2>
          <p>
            Common questions about my skills, project work, and how to connect
            for a website or frontend development task.
          </p>
        </div>

        <div className={styles.faqList}>
          {faqs.map((item, index) => (
            <details className={styles.faqItem} key={item.question} open={index === 0}>
              <summary>
                <span>{item.question}</span>
                <FaChevronDown className={styles.chevron} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
