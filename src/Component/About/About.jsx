
"use client";

import Image from "next/image";
import styles from "./About.module.css";


export default function About() {
  return (
    <section className={styles.aboutSection} id="About">
      <div className="container position-relative">

        <div className={styles.bgGlow}></div>

        <div className="row align-items-center">

          {/* LEFT SIDE */}
          <div className={`col-lg-6 ${styles.left}`}>
            <h2 className={styles.title}>
              About Me
            </h2>

            <div className={`${styles.imageCard} ${styles.mobileImage}`}>
              <Image
                src="/palak.jpg"
                alt="profile"
                width={320}
                height={320}
                className={styles.profileImg}
              />
            </div>

            <p className={styles.text}>
              I am currently a Computer Science student at RPSIT College,
              passionate about learning modern web development and UI/UX design.
              I love building creative and interactive websites using React and Next.js.
            </p>

            <p className={styles.text}>
              My focus is on front-end development, animations, and creating
              user-friendly interfaces that feel modern, smooth, and visually attractive.
              I am continuously improving my skills and exploring new technologies.
            </p>

            {/* INFO */}
            <div className={`${styles.info} row`}>
              
              <div className="col-md-4">
                <div>
                  <h2>Frontend</h2>
                  <p>React / Next.js</p>
                </div>
              </div>

              <div className="col-md-4">
                <div>
                  <h2>Learning</h2>
                  <p>UI / UX + Animations</p>
                </div>
              </div>

              <div className="col-md-4">
                <div>
                  <h2>Goal</h2>
                  <p>Full Stack Developer</p>
                </div>
              </div>

            </div>
          </div>

          {/* RIGHT SIDE */}
          <div className={`col-lg-6 d-flex justify-content-center ${styles.desktopImage}`}>
            <div className={styles.imageCard}>
              <Image
                src="/palak.jpg"
                alt="profile"
                width={320}
                height={320}
                className={styles.profileImg}
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
