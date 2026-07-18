"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./email.module.css";

export default function AiEmailPage() {
  const [prompt, setPrompt] = useState("");
  const [email, setEmail] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCopied(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setEmail("");
        setError(data.error || "Unable to generate email. Please try again.");
        return;
      }
      setEmail(data.email);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function copyToClipboard() {
    if (!email) return;
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
    } catch {
      setError("Could not copy the email. Please copy it manually.");
    }
  }

  return <div className={styles.page}>
    <div className={styles.workspace}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="#tools">Tools</Link><span>›</span><b>AI Cold Email Writer</b></nav>
      <header className={styles.intro}><p>Sales assistant</p><h1>AI Cold Email Writer</h1><span>Generate high-converting cold emails for sales outreach instantly.</span></header>

      <form className={styles.tool} onSubmit={handleSubmit}>
        <label htmlFor="prompt">Who are you writing to and what are you offering?</label>
        <div className={styles.inputRow}><textarea id="prompt" value={prompt} onChange={(event) => setPrompt(event.target.value)} placeholder="e.g., I'm reaching out to marketing managers at tech startups to offer our SEO services..." required rows={4} /></div>
        <button className={styles.generateButton} type="submit" disabled={isLoading}>{isLoading ? "Writing email..." : "Generate Email"}</button>
      </form>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <section className={`${styles.result} ${email ? styles.success : ""}`} aria-live="polite">
        <div className={styles.resultHeading}><div><h2>Generated Email</h2><p>{email ? "Your email is ready to send." : "Your AI-generated email will appear here."}</p></div>{email && <span className={styles.successState}>✓ Ready</span>}</div>
        <div className={styles.outputRow}><textarea aria-label="Generated email" value={email} readOnly placeholder="Generate an email to see it here" rows={8} /><button type="button" onClick={copyToClipboard} disabled={!email}>{copied ? "Copied" : "Copy to Clipboard"}</button></div>
      </section>

      <section className={styles.badges} aria-label="Trust badges"><span>◌ &nbsp; 100% Private</span><span>ϟ &nbsp; Instant Result</span><span>⌁ &nbsp; No Data Stored</span><span>◈ &nbsp; AI Powered</span></section>

      <section className={styles.howItWorks} aria-labelledby="how-it-works"><h2 id="how-it-works">How it works</h2><ol><li><b>1</b><div><strong>Enter Your Prompt</strong><span>Describe who you're writing to and what you're offering.</span></div></li><li><b>2</b><div><strong>Generate Email</strong><span>AI creates a professional cold email with subject line.</span></div></li><li><b>3</b><div><strong>Copy &amp; Send</strong><span>Paste directly into your email client and hit send.</span></div></li></ol></section>

      <section className={styles.otherTools}>
        <h2 className={styles.otherToolsTitle}>Try Other Tools</h2>
        <div className={styles.otherToolsGrid}>
          <Link href="/tools/drive-link" className={styles.toolCard}>
            <div className={`${styles.toolIcon} ${styles.blue}`}>↗</div>
            <h3 className={styles.blue}>Drive Link Generator</h3>
            <p>Convert Google Drive links to direct download links</p>
            <span className={styles.tryButton}>Try it →</span>
          </Link>
          <Link href="/tools/ai-caption" className={styles.toolCard}>
            <div className={`${styles.toolIcon} ${styles.green}`}>#</div>
            <h3 className={styles.green}>AI Caption Maker</h3>
            <p>Generate captions and hashtags for social media</p>
            <span className={styles.tryButton}>Try it →</span>
          </Link>
          <Link href="/tools/image-compressor" className={styles.toolCard}>
            <div className={`${styles.toolIcon} ${styles.purple}`}>▣</div>
            <h3 className={styles.purple}>Image Compressor</h3>
            <p>Compress images without losing quality</p>
            <span className={styles.tryButton}>Try it →</span>
          </Link>
        </div>
      </section>

      <section className={styles.contentSection}>
        <h2 className={styles.sectionTitle}>Overview</h2>
        <p className={styles.sectionText}>
          Writing a cold email or proposal that actually gets replies can take hours of overthinking. The SnapTools AI Cold Email Writer is designed to help freelancers, agency owners, and professionals generate highly persuasive, professional, and targeted pitches in seconds.
        </p>
        <p className={styles.sectionText}>
          Powered by advanced AI models, this tool doesn't just write generic templates—it crafts strategic copy designed to highlight your specific skills and convert your prospects into paying clients.
        </p>

        <h3 className={styles.subsectionTitle}>💡 How to Write the Perfect Prompt (Input)</h3>
        <p className={styles.sectionText}>To get the best results, you need to give the AI context. If you give a short prompt, the AI will guess your details (and might make up fake experience!).</p>
        
        <div className={styles.exampleBox}>
          <div className={styles.badExample}>
            <h4 className={styles.exampleTitle}>❌ Bad Input (Too short)</h4>
            <p className={styles.exampleText}>"Write an email for a software engineer job on Upwork."</p>
            <p className={styles.exampleNote}>(Result: The AI will hallucinate and invent 5 years of fake experience)</p>
          </div>
          <div className={styles.goodExample}>
            <h4 className={styles.exampleTitle}>✅ Good Input (Detailed & Specific)</h4>
            <p className={styles.exampleText}>"Write an Upwork proposal for a full-stack web development gig. I am a developer specializing in React.js, Next.js, Node.js, and Python. Mention that I have experience building fast, custom web applications like clinic management systems and social media platforms. Keep the tone professional but eager."</p>
            <p className={styles.exampleNote}>(Result: A highly accurate, personalized, and winning proposal)</p>
          </div>
        </div>

        <h3 className={styles.subsectionTitle}>⚙️ How to Use the AI Email Writer</h3>
        <ol className={styles.stepsList}>
          <li><strong>Enter Your Details:</strong> In the text box, describe exactly who you are writing to, what service you are offering, and your real skills.</li>
          <li><strong>Generate:</strong> Click the "Generate Email" button and let our advanced AI model draft your perfect pitch.</li>
          <li><strong>Review & Copy:</strong> The AI will generate a complete email with an engaging Subject Line. Simply review the placeholders (like [Client Name]), click "Copy to Clipboard", and send it off!</li>
        </ol>

        <h3 className={styles.subsectionTitle}>❓ Frequently Asked Questions (FAQ)</h3>
        <div className={styles.faqItem}>
          <p className={styles.faqQuestion}><strong>Q1: Which AI model is writing my emails?</strong></p>
          <p className={styles.faqAnswer}><strong>A:</strong> We use advanced, high-parameter language models (like the Llama 70B series) that are specifically fine-tuned for copywriting, sales strategy, and professional communication.</p>
        </div>
        <div className={styles.faqItem}>
          <p className={styles.faqQuestion}><strong>Q2: Why did the AI invent fake experience in my email?</strong></p>
          <p className={styles.faqAnswer}><strong>A:</strong> AI models try to fill in the blanks if they don't have enough information. To prevent this, always include your actual experience, tech stack, and years of work in your initial prompt. The more details you provide, the more accurate the email will be.</p>
        </div>
        <div className={styles.faqItem}>
          <p className={styles.faqQuestion}><strong>Q3: Can I write emails for different industries?</strong></p>
          <p className={styles.faqAnswer}><strong>A:</strong> Absolutely! Whether you are pitching SEO services to a local dentist, applying for a freelance software engineering contract on Upwork, or reaching out to potential investors for your startup, the AI adapts to any industry you specify.</p>
        </div>
        <div className={styles.faqItem}>
          <p className={styles.faqQuestion}><strong>Q4: Is the generated text ready to send immediately?</strong></p>
          <p className={styles.faqAnswer}><strong>A:</strong> The AI gives you a highly optimized draft. We recommend reading through it once and filling in the bracketed placeholders like [Client Name] or [Your Phone Number] before hitting send.</p>
        </div>
      </section>
    </div>
  </div>;
}
