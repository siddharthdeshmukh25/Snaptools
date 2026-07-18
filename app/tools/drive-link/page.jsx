"use client";

import { useState } from "react";
import Link from "next/link";
import styles from "./drive.module.css";

export default function DriveLinkGeneratorPage() {
  const [inputUrl, setInputUrl] = useState("");
  const [resultUrl, setResultUrl] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setCopied(false);
    setIsLoading(true);

    try {
      const response = await fetch("/api/generate-drive-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ inputUrl }),
      });
      const data = await response.json();
      if (!response.ok || !data.success) {
        setResultUrl("");
        setError(data.error || "Unable to generate a direct download link.");
        return;
      }
      setResultUrl(data.directLink);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  async function pasteFromClipboard() {
    try {
      const value = await navigator.clipboard.readText();
      setInputUrl(value);
      setError("");
    } catch {
      setError("Clipboard access is unavailable. Please paste the link manually.");
    }
  }

  async function copyToClipboard() {
    if (!resultUrl) return;
    try {
      await navigator.clipboard.writeText(resultUrl);
      setCopied(true);
    } catch {
      setError("Could not copy the link. Please copy it manually.");
    }
  }

  return <div className={styles.page}>
    <div className={styles.workspace}>
      <nav className={styles.breadcrumb} aria-label="Breadcrumb"><Link href="/">Home</Link><span>›</span><Link href="#tools">Tools</Link><span>›</span><b>Drive Link Generator</b></nav>
      <header className={styles.intro}><p>Google Drive utility</p><h1>Drive Link Generator</h1><span>Convert Google Drive share links into direct download links instantly.</span></header>

      <form className={styles.tool} onSubmit={handleSubmit}>
        <label htmlFor="drive-url">Google Drive Share Link</label>
        <div className={styles.inputRow}><span className={styles.linkIcon} aria-hidden="true">↗</span><input id="drive-url" type="url" value={inputUrl} onChange={(event) => setInputUrl(event.target.value)} placeholder="https://drive.google.com/file/d/..." required /><button type="button" className={styles.pasteButton} onClick={pasteFromClipboard}>Paste</button></div>
        <button className={styles.generateButton} type="submit" disabled={isLoading}>{isLoading ? "Generating direct link..." : "Generate Direct Link"}</button>
      </form>

      {error && <p className={styles.error} role="alert">{error}</p>}

      <section className={`${styles.result} ${resultUrl ? styles.success : ""}`} aria-live="polite">
        <div className={styles.resultHeading}><div><h2>Direct Download Link</h2><p>{resultUrl ? "Your link is ready to use." : "Your generated direct link will appear here."}</p></div>{resultUrl && <span className={styles.successState}>✓ Ready</span>}</div>
        <div className={styles.outputRow}><input aria-label="Generated direct link" value={resultUrl} readOnly placeholder="Generate a link to see it here" /><button type="button" onClick={copyToClipboard} disabled={!resultUrl}>{copied ? "Copied" : "Copy"}</button><a href={resultUrl || undefined} target="_blank" rel="noreferrer" aria-disabled={!resultUrl} className={!resultUrl ? styles.disabled : ""}>Open</a></div>
      </section>

      <section className={styles.badges} aria-label="Trust badges"><span>◌ &nbsp; 100% Private</span><span>ϟ &nbsp; Instant Result</span><span>⌁ &nbsp; No Data Stored</span><span>◈ &nbsp; Browser Based</span></section>

      <section className={styles.howItWorks} aria-labelledby="how-it-works"><h2 id="how-it-works">How it works</h2><ol><li><b>1</b><div><strong>Paste Google Drive Link</strong><span>Add your shareable file link.</span></div></li><li><b>2</b><div><strong>Generate Direct Link</strong><span>We create a download-ready URL.</span></div></li><li><b>3</b><div><strong>Copy &amp; Share</strong><span>Use it anywhere you need.</span></div></li></ol></section>
    </div>
  </div>;
}
