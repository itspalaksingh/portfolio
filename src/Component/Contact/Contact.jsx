"use client";

import { useState } from "react";
import styles from "./Contact.module.css";

import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

export default function Contact() {
  const [status, setStatus] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const firstName = formData.get("first_name");
    const lastName = formData.get("last_name");
    const email = formData.get("email");
    const service = formData.get("service");
    const phone = formData.get("phone");
    const message = formData.get("message");
    const subject = `New portfolio message - ${service}`;
    const body = [
      `Name: ${firstName} ${lastName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Service: ${service}`,
      "",
      "Message:",
      message,
    ].join("\n");

    window.location.href = `mailto:palaksingh574412@gmail.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;
    form.reset();
    setStatus("Your email app is opening with the message details.");
  };

  return (
    <section id="Contact" className={styles.contact}>
      <div className={styles.container}>
        <div className={styles.left}>
          <h2>Let&apos;s work together!</h2>
          <p>
            I design and code beautifully simple things and I love what I do.
            Just simple like that!
          </p>

          <form className={styles.form} onSubmit={handleSubmit}>
            <div className={styles.row}>
              <input type="text" name="first_name" placeholder="First name" required />
              <input type="text" name="last_name" placeholder="Last name" required />
            </div>

            <div className={styles.row}>
              <input type="email" name="email" placeholder="Email address" required />
              <input type="tel" name="phone" placeholder="Phone number" required />
            </div>

            <select name="service" defaultValue="" required>
              <option value="" disabled>Please choose an option</option>
              <option>Web Development</option>
              <option>UI/UX Design</option>
            </select>

            <textarea name="message" placeholder="Message" required></textarea>

            <button type="submit">Send Message</button>

            {status && <p className={styles.status}>{status}</p>}
          </form>
        </div>

        <div className={styles.right}>
          <div className={styles.info}>
            <div className={styles.icon}><FaPhoneAlt /></div>
            <div>
              <p>Phone</p>
              <h2>+91 7319850187</h2>
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.icon}><FaEnvelope /></div>
            <div>
              <p>Email</p>
              <h2>palaksingh574412@gmail.com</h2>
            </div>
          </div>

          <div className={styles.info}>
            <div className={styles.icon}><FaMapMarkerAlt /></div>
            <div>
              <p>Address</p>
              <h2>Bihar,India</h2>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
