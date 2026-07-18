"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./Navbar.module.css";

const toolLinks = [
  ["Drive Link Generator", "/tools/drive-link"],
  ["AI Caption & Hashtag Maker", "/tools/ai-caption"],
  ["Image Compressor", "/tools/image-compressor"],
  ["AI Cold Email Writer", "/tools/ai-email"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className={styles.header}>
      <nav className={styles.nav} aria-label="Main navigation">
        <Link className={styles.logo} href="/" onClick={() => setOpen(false)}>
          <i>✦</i> Snap<span>Tools</span>
        </Link>
        <div className={styles.links}>
          <Link className={styles.active} href="/">Home</Link>
          <div className={styles.toolsDropdown}>
            <Link href="#tools">All Tools <span className={styles.chevron} aria-hidden="true" /></Link>
            <div className={styles.dropdownMenu}>
              <p>Explore tools</p>
              {toolLinks.map(([name, href]) => <Link href={href} key={href}>{name}<span aria-hidden="true">→</span></Link>)}
            </div>
          </div>
          <Link href="/about">About</Link><Link href="/blog">Blog</Link><Link href="/contact">Contact</Link>
        </div>
        <button className={styles.bookmark} type="button">★ <span>Bookmark</span></button>
        <button className={`${styles.menu} ${open ? styles.menuOpen : ""}`} type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><b /><b /><b /></button>
      </nav>
      <div className={`${styles.mobile} ${open ? styles.open : ""}`}>
        <Link href="/" onClick={() => setOpen(false)}>Home</Link><Link href="#tools" onClick={() => setOpen(false)}>All Tools</Link><Link href="/about" onClick={() => setOpen(false)}>About</Link><Link href="/blog" onClick={() => setOpen(false)}>Blog</Link><Link href="/contact" onClick={() => setOpen(false)}>Contact</Link>
      </div>
    </header>
  );
}
