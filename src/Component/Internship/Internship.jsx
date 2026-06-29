"use client";

import "swiper/css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";

import styles from "./Internship.module.css";
import Image from "next/image";

export default function Internship() {
  const data = [
    { id: 1, title: "Internship - Web Development" },
    { id: 2, title: "Internship - DSA using Java" },
    { id: 3, title: "Internship - Generative AI" },
    { id: 4, title: "Internship - Frontend Development" },
  ];

  return (
    <section className={styles.section}>
      <div className="container">

      {/* 🔥 HEADING */}
      <h2 className={styles.heading}>
        Experience & Certifications
      </h2>

      <Swiper
        modules={[Autoplay]}
        spaceBetween={25}
        loop={true}
        speed={1000} // 🔥 fast smooth slide
        autoplay={{
          delay: 1500,
          disableOnInteraction: false,
          pauseOnMouseEnter: true, // 🔥 hover पर रुक जाएगा
        }}
        breakpoints={{
          0: { slidesPerView: 1.2 },
          576: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          992: { slidesPerView: 4 },
        }}
      >

        {/* 🔥 DUPLICATE for LOOP */}
        {[...data, ...data].map((item, i) => (
          <SwiperSlide key={i}>
            <div className={styles.card}>
              <Image
                src={`/interns${item.id}.jpeg`}
                alt="Internship"
                width={300}
                height={200}
                className={styles.img}
              />
              <h2>{item.title}</h2>
            </div>
          </SwiperSlide>
        ))}

      </Swiper>
      </div>
    </section>
  );
}
