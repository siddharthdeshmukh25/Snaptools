"use client";

import { FormEvent, useState } from "react";
import styles from "../info.module.css";

export default function ContactPage() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setError("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: formData.get("name"), email: formData.get("email"), message: formData.get("message"), website: formData.get("website") }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || "We could not send your message. Please try again.");
        setStatus("error");
        return;
      }

      form.reset();
      setStatus("success");
    } catch {
      setError("We could not send your message. Please check your connection and try again.");
      setStatus("error");
    }
  }

  return <div className={styles.page}><div className={styles.wrap}>
    <header className={styles.hero}><p className={styles.eyebrow}>Contact SnapTools</p><h1>Have a question or a tool idea?</h1><p>Send a message with feedback, a feature request, or a question about SnapTools.</p></header>
    <section className={styles.contactGrid}>
      <aside className={styles.contactInfo}><h2>Let&apos;s talk</h2><p>We read every message and use feedback to make SnapTools more useful.</p><div><strong>What to share</strong><p>Tell us which tool you used, what you were trying to do, and how we can improve it.</p></div></aside>
      <form className={styles.form} onSubmit={handleSubmit}>
        <label>Name<input name="name" autoComplete="name" required maxLength={120} placeholder="Your name" /></label>
        <label>Email<input name="email" type="email" autoComplete="email" required maxLength={254} placeholder="you@example.com" /></label>
        <label style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap" }} aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off" /></label>
        <label>Message<textarea name="message" required rows={6} maxLength={5000} placeholder="How can we help?" /></label>
        <button type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending..." : "Send Message"}</button>
        {status === "success" && <p className={styles.notice} role="status">Thanks — your message has been sent.</p>}
        {status === "error" && <p className={styles.errorNotice} role="alert">{error}</p>}
      </form>
    </section>
  </div></div>;
}
