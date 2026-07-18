"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./caption.module.css";

export default function AICaptionPage() {
  const [topic, setTopic] = useState("");
  const [captions, setCaptions] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCopied(false);
    setCaptions("");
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
      setError("Could not copy. Please copy manually.");
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="#tools">Tools</Link><span>›</span><b>AI Caption & Hashtag Maker</b></nav>
        <header className={styles.intro}><p>AI Content Tools</p><h1>AI Caption & Hashtag Maker</h1><span>Generate engaging captions and trending hashtags for any platform in seconds.</span></header>
        <div className={styles.card}>
          <p className={styles.subtitle}>Generate engaging captions and trending hashtags for any platform in seconds.</p>

          <form className={styles.tool} onSubmit={handleSubmit}>
            <label htmlFor="caption-topic">Describe Your Post</label>
            <textarea
              id="caption-topic"
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              placeholder="Working late night on code at a cafe. Drinking coffee. Make it motivational for tech creators."
              required
              rows={4}
              className={styles.textarea}
            />
            <button className={styles.generateButton} type="submit" disabled={isLoading || !topic.trim()}>
              {isLoading ? "Generating..." : "Generate Captions"}
            </button>
          </form>

          {error && <p className={styles.error} role="alert">{error}</p>}

          <section className={`${styles.result} ${captions ? styles.success : ""}`} aria-live="polite">
            <div className={styles.resultHeading}>
              <div>
                <h2>Your Captions</h2>
                <p>{captions ? "Ready to copy and post!" : "Your generated captions will appear here."}</p>
              </div>
              {captions && <span className={styles.successState}>✓ Ready</span>}
            </div>
            <div className={styles.outputRow}>
              <textarea
                aria-label="Generated captions"
                value={captions}
                readOnly
                placeholder="Generate captions to see them here"
                className={styles.outputTextarea}
              />
              <button type="button" onClick={copyToClipboard} disabled={!captions} className={styles.copyButton}>
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </section>

          <section className={styles.badges} aria-label="Trust badges">
            <span>◌ &nbsp; 100% Private</span>
            <span>ϟ &nbsp; Instant Result</span>
            <span>⌁ &nbsp; No Data Stored</span>
            <span>◈ &nbsp; Browser Based</span>
          </section>

          <section className={styles.howItWorks} aria-labelledby="how-it-works">
            <h2 id="how-it-works">How to Use AI Caption Maker</h2>
            <ol>
              <li>
                <b>1</b>
                <div>
                  <strong>Describe Your Post</strong>
                  <span>Enter a few words or a sentence about your photo, reel, or post.</span>
                </div>
              </li>
              <li>
                <b>2</b>
                <div>
                  <strong>Generate Captions</strong>
                  <span>Let our AI create engaging captions with emojis and hashtags.</span>
                </div>
              </li>
              <li>
                <b>3</b>
                <div>
                  <strong>Copy & Publish</strong>
                  <span>Paste directly to Instagram, LinkedIn, or Facebook!</span>
                </div>
              </li>
            </ol>
          </section>
        </div>

        <section className={styles.contentSection}>
          <h2 className={styles.sectionTitle}>Overview of SnapTools AI Caption & Hashtag Maker</h2>
          <p className={styles.sectionText}>
            Staring at a blank screen trying to think of the perfect Instagram caption? The SnapTools AI Caption & Hashtag Maker is the ultimate "Time-Saver Pill" for content creators, influencers, and marketers.
          </p>
          <p className={styles.sectionText}>
            Instead of spending 15 minutes stressing over what to write and hunting for trending hashtags, you can now generate highly engaging, professional, and ready-to-publish social media captions in just seconds. Whether it is a fitness reel, a tech vlog, or a late-night coding session, our AI understands your vibe and writes it for you.
          </p>

          <h3 className={styles.subsectionTitle}>💡 How to Write the Perfect Prompt</h3>
          <p className={styles.sectionText}>You don't need to write perfect English to use this tool! Just drop a casual thought, and the AI will do the heavy lifting.</p>
          
          <div className={styles.exampleBox}>
            <p className={styles.exampleLabel}><strong>❌ Bad Input (Too vague):</strong></p>
            <p className={styles.exampleText}>"Photo of me at a cafe."</p>
          </div>
          
          <div className={styles.exampleBox}>
            <p className={styles.exampleLabel}><strong>✅ Good Input (Sets the vibe & context):</strong></p>
            <p className={styles.exampleText}>"Working late night on code at a cafe. Drinking coffee. Make it motivational for tech creators."</p>
            <p className={styles.exampleNote}>(Result: A highly engaging caption with the perfect emojis and targeted tech/coding hashtags)</p>
          </div>

          <h3 className={styles.subsectionTitle}>⚙️ How to Use the AI Caption Maker</h3>
          <p className={styles.sectionText}>Follow these simple steps to get your perfect caption:</p>
          <ol className={styles.stepsList}>
            <li><strong>Drop Your Idea:</strong> Type a few words or a broken sentence about your photo, reel, or post in the input box.</li>
            <li><strong>Generate:</strong> Click the button and let our advanced AI instantly process your idea.</li>
            <li><strong>Copy & Publish:</strong> You will get a complete "Ready-to-Publish" package featuring engaging text, visual emojis, and SEO-friendly hashtags all in one block. Just hit 'Copy' and paste it directly onto Instagram, LinkedIn, or Facebook!</li>
          </ol>

          <h3 className={styles.subsectionTitle}>❓ Frequently Asked Questions (FAQ)</h3>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q1: Do I get the hashtags with the caption?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> Yes! That is our biggest feature. Unlike other tools that make you generate text and hashtags separately, SnapTools provides a complete package. Your hashtags are seamlessly integrated at the bottom of your caption.</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q2: Which social media platforms is this for?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> The generated captions are highly versatile and optimized for Instagram Reels, Posts, Facebook, LinkedIn, and even YouTube Shorts. Just mention your target platform in the prompt if you want a specific tone!</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q3: Are the generated hashtags actually good for reach?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> Absolutely. The AI is trained to include a strategic mix of broad and niche hashtags relevant to your prompt, helping your post get discovered by the right audience and boosting your organic reach.</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q4: Is it free to use?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> Yes! Our tool runs on blazing-fast AI models that generate your captions almost instantly, helping you streamline your content creation workflow without hitting a paywall.</p>
          </div>
        </section>
      </div>
    </div>
  );
}