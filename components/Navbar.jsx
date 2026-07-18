"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import styles from "./Navbar.module.css";

const toolLinks = [
  ["Drive Link Generator", "/tools/drive-link"],
  ["AI Caption & Hashtag Maker", "/tools/ai-caption"],
  ["Image Compressor", "/tools/image-compressor"],
  ["AI Cold Email Writer", "/tools/ai-email"],
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const pathname = usePathname();
  const activeClass = (href) => pathname === href ? styles.active : "";
  const closeMenu = () => { setOpen(false); setToolsOpen(false); };

  return <header className={styles.header}>
    <nav className={styles.nav} aria-label="Main navigation">
      <Link className={styles.logo} href="/" onClick={closeMenu}><i>ϟ</i> Snap<span>Tools</span></Link>
      <div className={styles.links}>
        <Link className={activeClass("/")} href="/">Home</Link>
        <div className={styles.toolsDropdown}>
          <Link className={pathname.startsWith("/tools/") ? styles.active : ""} href="/#tools">All Tools <span className={styles.chevron} aria-hidden="true" /></Link>
          <div className={styles.dropdownMenu}><p>Explore tools</p>{toolLinks.map(([name, href]) => <Link href={href} key={href}>{name}<span aria-hidden="true">→</span></Link>)}</div>
        </div>
        <Link className={activeClass("/about")} href="/about">About</Link><Link className={activeClass("/blog")} href="/blog">Blog</Link><Link className={activeClass("/contact")} href="/contact">Contact</Link>
      </div>
      <button className={`${styles.menu} ${open ? styles.menuOpen : ""}`} type="button" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}><b /><b /><b /></button>
    </nav>
    <div className={`${styles.mobile} ${open ? styles.open : ""}`}>
      <Link className={activeClass("/")} href="/" onClick={closeMenu}>Home</Link>
      <button className={styles.mobileToolsButton} type="button" aria-expanded={toolsOpen} onClick={() => setToolsOpen(!toolsOpen)}>All Tools <span className={`${styles.mobileChevron} ${toolsOpen ? styles.mobileChevronOpen : ""}`} aria-hidden="true" /></button>
      <div className={`${styles.mobileToolList} ${toolsOpen ? styles.mobileToolListOpen : ""}`}>{toolLinks.map(([name, href]) => <Link href={href} key={href} onClick={closeMenu}><span>{name}</span><b aria-hidden="true">→</b></Link>)}</div>
      <Link className={activeClass("/about")} href="/about" onClick={closeMenu}>About</Link><Link className={activeClass("/blog")} href="/blog" onClick={closeMenu}>Blog</Link><Link className={activeClass("/contact")} href="/contact" onClick={closeMenu}>Contact</Link>
    </div>
  </header>;
}
