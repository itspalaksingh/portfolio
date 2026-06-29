"use client";

import Image from "next/image";
import styles from "./Education.module.css";


export default function Education() {
  return (
    <section className={styles.section} id="Education">
      <div className="container">

        <h2 className={styles.heading}>My Education</h2>

        {/* 🔥 ROW (ALL CARDS IN ONE ROW) */}
        <div className="row g-4">

          {/* CARD 1 */}
          <div className="col-lg-4 col-md-6">
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <Image src="/dav.jpg" alt="School" width={300} height={200} />
                <div>
                  <h2 className={styles.year}>2020 - 2021</h2>
                  <h2 className={styles.cardTitle}>10th (Secondary School)</h2>
                  <p>D.A.V Public School (Dhori, Bokaro)</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 2 */}
          <div className="col-lg-4 col-md-6">
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <Image src="/ggps.jpeg" alt="College" width={300} height={200} />
                <div>
                  <h2 className={styles.year}>2022 - 2023</h2>
                  <h2 className={styles.cardTitle}>12th (Senior Secondary)</h2>
                  <p>Guru Gobind Singh Public School (Bokaro)</p>
                </div>
              </div>
            </div>
          </div>

          {/* CARD 3 */}
          <div className="col-lg-4 col-md-6">
            <div className={styles.card}>
              <div className={styles.cardContent}>
                <Image src="/rpsit.jpg" alt="College" width={300} height={200} />
                <div>
                  <h2 className={styles.year}>2023 - 2027</h2>
                  <h2 className={styles.cardTitle}>Bachelor Degree</h2>
                  <p>R.P Sharma Institute of Technology</p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
