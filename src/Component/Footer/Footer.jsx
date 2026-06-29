"use client";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

import Image from "next/image";
import Link from "next/link";

import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className="row text-center text-md-start g-4">
          {/* LEFT */}
          <div className="col-md-3">
            <div className={styles.logoBox}>
              <Image
                src="/white-logo.png"
                alt="logo"
                width={55}
                height={55}
                className={styles.logoImg}
              />
              <h2 className={styles.brand}>ortfolio</h2>
            </div>

            <p className={styles.desc}>
              I create modern and responsive web experiences with clean design
              and optimized performance.
            </p>
          </div>

          {/* QUICK LINKS */}
          <div className="col-md-3">
            <h2 className={styles.heading}>Quick Links</h2>
            <ul className={styles.links}>
              <li>
                <Link href="/">Home</Link>
              </li>
              <li>
                <Link href="/about">About</Link>
              </li>
              <li>
                <Link href="/internship">Internship</Link>
              </li>
              <li>
                <Link href="/projects">Projects</Link>
              </li>
              <li>
                <Link href="/faq">FAQ</Link>
              </li>
              <li>
                <Link href="/sitemap">Sitemap</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* CONTACT (SHIFT FIXED) */}
          <div className="col-md-3">
            <h2 className={styles.heading}>Contact</h2>
            <ul className={styles.contact}>
              <li>
                <FaPhoneAlt />
                +91 7319850187
              </li>
              <li>
                <FaEnvelope />
                palaksingh574412@gmail.com
              </li>
              <li>
                <FaMapMarkerAlt />
                Bihar, India
              </li>
            </ul>
          </div>

          {/* MAP */}
          <div className="col-md-3">
            <h2 className={styles.heading}>My Location</h2>

            <div className={styles.mapBox}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3620.1234!2d85.1234!3d25.1234!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0:0x0!2zMjXCsDA3JzI0LjAiTiA4NcKwMDcnMjQuMCJF!5e0!3m2!1sen!2sin!4v0000000000"
                className={styles.map}
                loading="lazy"
                allowFullScreen
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className={styles.bottom}>
          © 2026 All Rights Reserved by <span>Palak Singh ❤️</span>
        </div>
      </div>
    </footer>
  );
}
