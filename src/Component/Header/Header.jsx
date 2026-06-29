"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

import styles from "./Header.module.css";
import { MdLegendToggle } from "react-icons/md";
import { RxCross2 } from "react-icons/rx";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/internship", label: "Internship" },
    { href: "/skills", label: "Skills" },
    { href: "/projects", label: "Projects" },
    { href: "/education", label: "Education" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ];

  return (
    <header className={styles.header}>
      
      <div className={`container d-flex justify-content-between align-items-center ${styles.inner}`}>

        {/* LEFT */}
        <div className={`${styles.left} d-flex align-items-center`}>
          <div className={styles.logo}>
            <Image src="/logo1.1.png" alt="logo" width={78} height={78} />
          </div>
          <div className={styles.email}>
            palaksingh574412@gmail.com
          </div>
        </div>

        <div className={styles.rightActions}>
          {/* NAV */}
          <nav className={`${styles.nav} ${menuOpen ? styles.active : ""}`}>
            {navLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? styles.current : ""}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <Link href="/#Contact" className={styles.hireBtn} onClick={() => setMenuOpen(false)}>
            Hire Me!
          </Link>

          {/* TOGGLE */}
          <button
            type="button"
            className={styles.toggle}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <RxCross2 /> : <MdLegendToggle />}
          </button>
        </div>

      </div>

    </header>
  );
}
