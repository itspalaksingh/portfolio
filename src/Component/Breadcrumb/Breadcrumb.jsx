"use client";

import Link from "next/link";
import { FaGreaterThan } from "react-icons/fa";
import styles from "./Breadcrumb.module.css";

export default function Breadcrumb({ current }) {
  return (
    <header className={styles.pageBanner}>
      
      <div className={styles.hexGroup} aria-hidden="true">
        <span />
        <span />
        <span />
      </div>

      <div className={styles.content}>
        <h2>{current}</h2>

        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link>

          <FaGreaterThan size={16} style={{ color: "#fff" }} />

          <span>{current}</span>
        </nav>
      </div>

      <div className={styles.pulseLine} aria-hidden="true">
        <span />
      </div>

    </header>
  );
}
