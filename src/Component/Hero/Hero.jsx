"use client";

import Image from "next/image";
import CountUp from "react-countup";
import { FaGithub, FaLinkedin, FaInstagram, FaFacebook } from "react-icons/fa";
import { MdOutlineFileDownload } from "react-icons/md";
import styles from "./Hero.module.css";

export default function Hero() {
  const socialLinks = [
    {
      href: "https://github.com/itspalaksingh",
      label: "GitHub",
      icon: <FaGithub />,
    },
    {
      href: "https://www.linkedin.com/in/palaksingh574412/",
      label: "LinkedIn",
      icon: <FaLinkedin />,
    },
    {
      href: "https://www.instagram.com/palakk__1211?igsh=MTdkOTZmY2xiYm9xaQ==",
      label: "Instagram",
      icon: <FaInstagram />,
    },
    {
      href: "https://www.facebook.com/palaksingh574412",
      label: "Facebook",
      icon: <FaFacebook />,
    },
  ];

  return (
    <section id="Home" className={styles.hero}>
      <div className="container">
        <div className={`row align-items-center ${styles.heroRow}`}>
          <div className={`col-lg-6 ${styles.textCol}`}>
            <div className={styles.introText}>
              <h1 className={styles.name}>I&apos;m Palak</h1>

              <h2 className={styles.typing}>
                Web Developer + UX <br />
                <span className={styles.designer}>Designer</span>
              </h2>
            </div>

            <div className={styles.mobileImage}>
              <Image src="/image.png" alt="profile" width={300} height={300} />
            </div>

            <p className={styles.desc}>
              I create modern, responsive and user-friendly websites. I break down
              complex user experience problems to create integrity focussed solutions
              that connect billions of people.
            </p>

            <div className={`d-flex align-items-center gap-3 flex-wrap ${styles.actions}`}>
              <a href="/palak.cv.jpg" download className={styles.cvBtn}>
                Download CV <MdOutlineFileDownload />
              </a>

              <div className={`d-flex gap-2 ${styles.socials}`}>
                {socialLinks.map((item) => (
                  <a
                    key={item.label}
                    href={item.href}
                    className={styles.iconCircle}
                    aria-label={item.label}
                    title={item.label}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    {item.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className={`col-lg-6 text-center mt-5 mt-lg-0 ${styles.desktopImage}`}>
            <div className={styles.heroImg}>
              <Image src="/image.png" alt="profile" width={300} height={300} />
            </div>
          </div>
        </div>

        <div className={`row text-center ${styles.stats}`}>
          <div className="col-6 col-lg-3">
            <div className={styles.statBox}>
              <h3><CountUp end={1} duration={2.5} suffix="+" /></h3>
              <p>Years Learning</p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className={styles.statBox}>
              <h3><CountUp end={3} duration={2.5} suffix="+" /></h3>
              <p>Projects Completed</p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className={styles.statBox}>
              <h3><CountUp end={5} duration={2.5} suffix="+" /></h3>
              <p>Technologies Learned</p>
            </div>
          </div>

          <div className="col-6 col-lg-3">
            <div className={styles.statBox}>
              <h3><CountUp end={100} duration={2.5} suffix="%" /></h3>
              <p>Dedication</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
