"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./caption.module.css";

export default function AICaptionPage() {
  const [topic, setTopic] = useState("");
  const [captions, setCaptions] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copiedOutput, setCopiedOutput] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCopiedOutput("");
    setCaptions("");
    setHashtags("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate-caption", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic }),
      });
      const data = await response.json();

      if (!response.ok || !data.success) {
        setError(data.error || "Unable to generate captions. Please try again.");
        return;
      }

      setCaptions(data.captionsWithHashtags);
      setHashtags(data.hashtags);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function copyToClipboard(content, outputName) {
    if (!content) return;

    try {
      await navigator.clipboard.writeText(content);
      setCopiedOutput(outputName);
    } catch {
      setError("Could not copy. Please copy manually.");
    }
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <Link href="/">Home</Link><span>›</span><Link href="#tools">Tools</Link><span>›</span><b>AI Caption & Hashtag Generator</b>
        </nav>

        <header className={styles.intro}>
          <p>AI Content Tools</p>
          <h1>AI Caption & Hashtag Generator</h1>
          <span>Generate ready-to-post captions with hashtags, plus a separate hashtag-only list for any platform.</span>
        </header>

        <div className={styles.card}>
          <p className={styles.subtitle}>Use one post idea to get both a complete caption with hashtags and a separate copy-ready hashtag list.</p>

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
              {isLoading ? "Generating..." : "Generate Caption & Hashtags"}
            </button>
          </form>

          {error && <p className={styles.error} role="alert">{error}</p>}

          <div className={styles.results} aria-live="polite">
            <section className={`${styles.result} ${captions ? styles.success : ""}`}>
              <div className={styles.resultHeading}>
                <div>
                  <h2>Caption + Hashtags</h2>
                  <p>{captions ? "Ready to copy and post!" : "Your complete caption will appear here."}</p>
                </div>
                {captions && <span className={styles.successState}>✓ Ready</span>}
              </div>
              <div className={styles.outputRow}>
                <textarea aria-label="Generated captions and hashtags" value={captions} readOnly placeholder="Generate to see captions with hashtags" className={styles.outputTextarea} />
                <button type="button" onClick={() => copyToClipboard(captions, "captions")} disabled={!captions} className={styles.copyButton}>
                  {copiedOutput === "captions" ? "Copied" : "Copy"}
                </button>
              </div>
            </section>

            <section className={`${styles.result} ${hashtags ? styles.success : ""}`}>
              <div className={styles.resultHeading}>
                <div>
                  <h2>Only Hashtags</h2>
                  <p>{hashtags ? "A clean, relevant hashtag list—nothing else." : "Your hashtag-only list will appear here."}</p>
                </div>
                {hashtags && <span className={styles.successState}>✓ Ready</span>}
              </div>
              <div className={styles.outputRow}>
                <textarea aria-label="Generated hashtags only" value={hashtags} readOnly placeholder="Generate to see only hashtags" className={styles.outputTextarea} />
                <button type="button" onClick={() => copyToClipboard(hashtags, "hashtags")} disabled={!hashtags} className={styles.copyButton}>
                  {copiedOutput === "hashtags" ? "Copied" : "Copy"}
                </button>
              </div>
            </section>
          </div>

          <section className={styles.badges} aria-label="Trust badges">
            <span>◌ &nbsp; 100% Private</span>
            <span>ϟ &nbsp; Instant Result</span>
            <span>⌁ &nbsp; No Data Stored</span>
            <span>◈ &nbsp; Browser Based</span>
          </section>

          <section className={styles.howItWorks} aria-labelledby="how-it-works">
            <h2 id="how-it-works">How to Use the AI Caption & Hashtag Generator</h2>
            <ol>
              <li><b>1</b><div><strong>Describe Your Post</strong><span>Enter a few words or a sentence about your photo, reel, or post.</span></div></li>
              <li><b>2</b><div><strong>Generate Both Outputs</strong><span>AI creates captions with hashtags and a separate hashtag-only list.</span></div></li>
              <li><b>3</b><div><strong>Copy & Publish</strong><span>Copy the result you need and paste it into any social platform.</span></div></li>
            </ol>
          </section>
        </div>

        <section className={styles.contentSection}>
          <h2 className={styles.sectionTitle}>AI Caption Generator and AI Hashtag Generator in One Tool</h2>
          <p className={styles.sectionText}>Staring at a blank screen trying to think of the perfect Instagram caption or relevant hashtags? SnapTools gives creators, influencers, and marketers both from one simple prompt.</p>
          <p className={styles.sectionText}>Instead of spending 15 minutes writing copy and hunting for hashtags, generate a ready-to-publish caption with hashtags and a separate hashtag-only list in seconds. Whether it is a fitness reel, tech vlog, or late-night coding session, the AI understands your vibe and writes it for you.</p>

          <h3 className={styles.subsectionTitle}>💡 How to Write the Perfect Prompt</h3>
          <p className={styles.sectionText}>You do not need to write perfect English. Drop a casual thought and include the vibe, platform, or audience if you have one.</p>
          <div className={styles.exampleBox}><p className={styles.exampleLabel}><strong>❌ Too vague:</strong></p><p className={styles.exampleText}>“Photo of me at a cafe.”</p></div>
          <div className={styles.exampleBox}><p className={styles.exampleLabel}><strong>✅ Better prompt:</strong></p><p className={styles.exampleText}>“Working late night on code at a cafe. Drinking coffee. Make it motivational for tech creators.”</p><p className={styles.exampleNote}>(Result: engaging captions plus targeted tech and coding hashtags)</p></div>

          <h3 className={styles.subsectionTitle}>How to Use the AI Caption Maker</h3>
          <ol className={styles.stepsList}>
            <li><strong>Drop Your Idea:</strong> Type a few words or a sentence about your photo, reel, or post.</li>
            <li><strong>Generate:</strong> Click the button and let AI process your idea.</li>
            <li><strong>Copy What You Need:</strong> Copy the full caption with hashtags, or copy only the hashtag list.</li>
          </ol>

          <h3 className={styles.subsectionTitle}>Frequently Asked Questions</h3>
          <div className={styles.faqItem}><p className={styles.faqQuestion}><strong>Can I get only hashtags without a caption?</strong></p><p className={styles.faqAnswer}><strong>Yes.</strong> Every generation gives you two separate results: a caption with hashtags and a clean, hashtag-only list. Copy the one you need.</p></div>
          <div className={styles.faqItem}><p className={styles.faqQuestion}><strong>Which social media platforms is this for?</strong></p><p className={styles.faqAnswer}>The results work for Instagram Reels and posts, Facebook, LinkedIn, and YouTube Shorts. Mention your platform in the prompt for a more specific tone.</p></div>
          <div className={styles.faqItem}><p className={styles.faqQuestion}><strong>Are the hashtags relevant to my post?</strong></p><p className={styles.faqAnswer}>Yes. The AI creates a mix of broad and niche hashtags based on the details in your prompt.</p></div>
          <div className={styles.faqItem}><p className={styles.faqQuestion}><strong>Is it free to use?</strong></p><p className={styles.faqAnswer}>Yes. Generate captions and hashtags without a paywall.</p></div>
        </section>
      </div>
    </div>
  );
}
