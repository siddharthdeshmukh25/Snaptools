import Link from "next/link";
import styles from "./page.module.css";

const tools = [
  { name: "Drive Link Generator", description: "Convert any Google Drive link into a direct download link instantly.", href: "/tools/drive-link", icon: "↗", color: "blue" },
  { name: "AI Caption & Hashtag Maker", description: "Generate engaging captions and trending hashtags for any platform.", href: "/tools/ai-caption", icon: "#", color: "green" },
  { name: "Image Compressor", description: "Compress JPG, PNG, WebP images right in your browser. No uploads.", href: "/tools/image-compressor", icon: "▣", color: "purple" },
  { name: "AI Cold Email Writer", description: "Write high-converting cold emails that get replies and close deals.", href: "/tools/ai-email", icon: "✉", color: "sky" },
];

const benefits = [
  ["ϟ", "Blazing Fast", "Get things done in seconds, not minutes."],
  ["♦", "100% Private", "Your data stays in your browser. Always."],
  ["✦", "Completely Free", "No hidden costs. No signups."],
  ["◎", "Works Everywhere", "Use on any device, any browser, anywhere."],
];

const stats = [["♟", "500K+", "Happy Users"], ["▤", "2M+", "Tasks Completed"], ["✓", "99.9%", "Success Rate"], ["▣", "0 MB", "Server Storage Used"]];

export default function Home() {
  return (
    <div className={styles.page}>
      <section className={styles.hero}>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>✦ Your Daily Digital Shortcuts</p>
          <h1>Your Daily<br />Digital Shortcuts.<span>Fast, Free, and Simple.</span></h1>
          <p className={styles.lead}>SnapTools brings all the essential online tools you use every day into one fast, free, and simple platform.</p>
          <div className={styles.heroActions}>
            <Link className={styles.primaryButton} href="#tools">Explore Tools <span>→</span></Link>
            <button className={styles.secondaryButton} type="button">★ Bookmark SnapTools</button>
          </div>
          <div className={styles.socialProof}><div className={styles.avatars}><span>R</span><span>S</span><span>A</span></div><p>Join <strong>100K+</strong> creators, freelancers,<br />and professionals.</p></div>
        </div>
        <div className={styles.deviceWrap} aria-label="SnapTools preview">
          <div className={styles.glow} />
          <div className={styles.laptop}>
            <div className={styles.camera} />
            <div className={styles.screen}>
              <div className={styles.screenBrand}><b>ϟ</b> Snap<span>Tools</span></div>
              <h2>All Tools. One Place.</h2><p>Fast, simple and 100% free to use.</p>
              <div className={styles.previewGrid}>{tools.map((tool) => <div className={styles.previewCard} key={tool.name}><i className={styles[tool.color]}>{tool.icon}</i><div><b>{tool.name}</b><small>{tool.description}</small><em>→</em></div></div>)}</div>
            </div>
          </div>
          <div className={styles.laptopBase} />
        </div>
      </section>

      <section className={styles.toolsSection} id="tools">
        <div className={styles.searchBar}><span>⌕</span><input aria-label="Search tools" placeholder="Search any tool you need..." /><button type="button">Search</button></div>
        <div className={styles.sectionHeading}><h2>▰ &nbsp; Our Core Tools</h2><p>Powerful tools to save you time and effort.</p></div>
        <div className={styles.toolGrid}>{tools.map((tool) => <article className={styles.toolCard} key={tool.name}><div className={`${styles.toolIcon} ${styles[tool.color]}`}>{tool.icon}</div><h3 className={styles[tool.color]}>{tool.name}</h3><p>{tool.description}</p><Link className={`${styles.openTool} ${styles[tool.color]}`} href={tool.href}>Open Tool <span>→</span></Link></article>)}</div>
      </section>

      <section className={styles.benefits}>{benefits.map(([icon, title, text]) => <article key={title}><i>{icon}</i><div><h3>{title}</h3><p>{text}</p></div></article>)}</section>
      <section className={styles.stats}>{stats.map(([icon, figure, label]) => <article key={figure}><i>{icon}</i><div><strong>{figure}</strong><span>{label}</span></div></article>)}</section>
      <nav className={styles.mobileDock} aria-label="Mobile navigation"><Link href="/">⌂<span>Home</span></Link><Link href="#tools">▦<span>All Tools</span></Link><button type="button">☆<span>Favorites</span></button><Link href="/about">♙<span>About</span></Link></nav>
    </div>
  );
}
