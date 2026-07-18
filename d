"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./caption.module.css";

export default function AiCaptionPage() {
  const [topic, setTopic] = useState("");
  const [captions, setCaptions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCopied(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate-caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setCaptions("");
        setError(data.error || "Unable to generate captions. Please try again.");
        return;
      }
      setCaptions(data.captions);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function copyToClipboard() {
    if (!captions) return;
    try {
      await navigator.clipboard.writeText(captions);
      setCopied(true);
    } catch {
      setError("Could not copy the captions. Please copy them manually.");
    }
  }

  return <div className={styles.page}>
    <div className={styles.workspace}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="#tools">Tools</Link><span>›</span><b>AI Caption & Hashtag Maker</b></nav>
      <header className={styles.intro}><p>Social media assistant</p><h1>AI Caption & Hashtag Maker</h1><span>Generate engaging social media captions with trending hashtags instantly.</span></header>

      <form className={styles.tool} onSubmit={handleSubmit}>
        <label htmlFor="topic">What is your post about?</label>
        <div className={styles.inputRow}><textarea id="topic" value={topic} onChange={(event) => setTopic(event.target.value)} placeholder="e.g., A photo of my morning coffee routine..." required rows={4} /></div>
        <button className={styles.generateButton} type="submit" disabled={isLoading}>{isLoading ? "Generating AI Magic..." : "Generate Captions"}</button>
      </form>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <section className={`${styles.result} ${captions ? styles.success : ""}`} aria-live="polite">
        <div className={styles.resultHeading}><div><h2>Generated Captions</h2><p>{captions ? "Your captions are ready to use." : "Your AI-generated captions will appear here."}</p></div>{captions && <span className={styles.successState}>✓ Ready</span>}</div>
        <div className={styles.outputRow}><textarea aria-label="Generated captions" value={captions} readOnly placeholder="Generate captions to see them here" rows={8} /><button type="button" onClick={copyToClipboard} disabled={!captions}>{copied ? "Copied" : "Copy to Clipboard"}</button></div>
      </section>

      <section className={styles.badges} aria-label="Trust badges"><span>◌ &nbsp; 100% Private</span><span>ϟ &nbsp; Instant Result</span><span>⌁ &nbsp; No Data Stored</span><span>◈ &nbsp; AI Powered</span></section>

      <section className={styles.howItWorks} aria-labelledby="how-it-works"><h2 id="how-it-works">How it works</h2><ol><li><b>1</b><div><strong>Enter Your Topic</strong><span>Describe what your post is about.</span></div></li><li><b>2</b><div><strong>Generate Captions</strong><span>AI creates engaging captions with hashtags.</span></div></li><li><b>3</b><div><strong>Copy & Use</strong><span>Paste directly into your social media.</span></div></li></ol></section>

      <section className={styles.promptGuide} aria-labelledby="prompt-guide">
        <h2 id="prompt-guide">💡 How to Write the Perfect Prompt</h2>
        <p className={styles.promptIntro}>You don't need to write perfect English to use this tool! Just drop a casual thought, and the AI will do the heavy lifting.</p>
        <div className={styles.promptExamples}>
          <div className={styles.promptExample}>
            <span className={styles.exampleLabel}>❌ Bad Input (Too vague):</span>
            <code className={styles.exampleCode}>"Photo of me at a cafe."</code>
          </div>
          <div className={styles.promptExample}>
            <span className={styles.exampleLabel}>✅ Good Input (Sets the vibe & context):</span>
            <code className={styles.exampleCode}>"Working late night on code at a cafe. Drinking coffee. Make it motivational for tech creators."</code>
            <span className={styles.exampleResult}>(Result: A highly engaging caption with the perfect emojis and targeted tech/coding hashtags)</span>
          </div>
        </div>
      </section>

      <section className={styles.usageSteps} aria-labelledby="usage-steps">
        <h2 id="usage-steps">⚙️ How to Use the AI Caption Maker</h2>
        <ol className={styles.usageList}>
          <li><strong>Drop Your Idea:</strong> Type a few words or a broken sentence about your photo, reel, or post in the input box.</li>
          <li><strong>Generate:</strong> Click the button and let our advanced AI instantly process your idea.</li>
          <li><strong>Copy & Publish:</strong> You will get a complete "Ready-to-Publish" package featuring engaging text, visual emojis, and SEO-friendly hashtags all in one block. Just hit 'Copy' and paste it directly onto Instagram, LinkedIn, or Facebook!</li>
        </ol>
      </section>

      <section className={styles.faq} aria-labelledby="faq-section">
        <h2 id="faq-section">❓ Frequently Asked Questions (FAQ)</h2>
        <div className={styles.faqList}>
          <div className={styles.faqItem}>
            <strong>Q1: Do I get the hashtags with the caption?</strong>
            <p>A: Yes! That is our biggest feature. Unlike other tools that make you generate text and hashtags separately, SnapTools provides a complete package. Your hashtags are seamlessly integrated at the bottom of your caption.</p>
          </div>
          <div className={styles.faqItem}>
            <strong>Q2: Which social media platforms is this for?</strong>
            <p>A: The generated captions are highly versatile and optimized for Instagram Reels, Posts, Facebook, LinkedIn, and even YouTube Shorts. Just mention your target platform in the prompt if you want a specific tone!</p>
          </div>
          <div className={styles.faqItem}>
            <strong>Q3: Are the generated hashtags actually good for reach?</strong>
            <p>A: Absolutely. The AI is trained to include a strategic mix of broad and niche hashtags relevant to your prompt, helping your post get discovered by the right audience and boosting your organic reach.</p>
          </div>
          <div className={styles.faqItem}>
            <strong>Q4: Is it free to use?</strong>
            <p>A: Yes! Our tool runs on blazing-fast AI models that generate your captions almost instantly, helping you streamline your content creation workflow without hitting a paywall.</p>
          </div>
        </div>
      </section>
    </div>
  </div>;
}