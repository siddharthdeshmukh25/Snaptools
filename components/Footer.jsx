import Link from "next/link";
import styles from "./Footer.module.css";

const groups = [
  ["Tools", [["All Tools", "/#tools"], ["Drive Link Generator", "/tools/drive-link"], ["AI Caption Maker", "/tools/ai-caption"], ["Image Compressor", "/tools/image-compressor"]]],
  ["Company", [["About Us", "/about"], ["Blog", "/blog"], ["Contact", "/contact"]]],
  ["Legal", [["Privacy Policy", "/privacy-policy"], ["Terms of Service", "/terms-of-service"], ["Disclaimer", "/disclaimer"]]],
];

export default function Footer() { return <footer className={styles.footer}><div className={styles.grid}><div className={styles.brand}><Link href="/"><i>ϟ</i> Snap<span>Tools</span></Link><p>Your daily digital shortcuts.<br />Fast, free, and simple.</p><div className={styles.social}>Simple tools. Clear results.</div></div>{groups.map(([title, links]) => <div className={styles.group} key={title}><h3>{title}</h3>{links.map(([label, href]) => <Link key={label} href={href}>{label}</Link>)}</div>)}<form className={styles.subscribe}><h3>Stay Updated</h3><p>Get new tools and updates in your inbox.</p><div><input aria-label="Email address" placeholder="Enter your email" type="email" /><button>Subscribe</button></div></form></div><p className={styles.copy}>© 2026 SnapTools. All rights reserved.</p></footer>; }
