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

      <section className={styles.content} aria-label="About the Drive Link Generator">
        <div className={styles.contentIntro}>
          <p className={styles.eyebrow}>Google Drive direct download links</p>
          <h2>Share files without the extra preview page</h2>
          <p>Google Drive share links usually open a preview page before a visitor can download a file. SnapTools converts a standard share link into a direct download link, so your visitors can get to the file with fewer clicks.</p>
        </div>

        <div className={styles.featureGrid}>
          <article><span>01</span><h3>Better user experience</h3><p>Give visitors a clear download path instead of making them navigate a Google Drive preview first.</p></article>
          <article><span>02</span><h3>Made for websites</h3><p>Use the generated URL in a download button, an HTML link, a resource library, or a digital-product page.</p></article>
          <article><span>03</span><h3>Useful in emails</h3><p>Add a download-ready link to newsletters and outreach emails for a smoother handoff to your file.</p></article>
        </div>

        <div className={styles.guide}>
          <div><p className={styles.eyebrow}>Step-by-step guide</p><h2>How to create a Google Drive direct download link</h2></div>
          <ol>
            <li><b>1</b><div><h3>Update file permissions</h3><p>In Google Drive, right-click your file and choose Share. Set General access to <strong>Anyone with the link</strong>.</p></div></li>
            <li><b>2</b><div><h3>Copy and paste the share link</h3><p>Copy the Google Drive file link and paste it into the generator above.</p></div></li>
            <li><b>3</b><div><h3>Generate, copy, and share</h3><p>Select Generate Direct Link, then copy the result for your website, email, or download button.</p></div></li>
          </ol>
        </div>

        <section className={styles.faq} aria-labelledby="drive-link-faq">
          <p className={styles.eyebrow}>Frequently asked questions</p><h2 id="drive-link-faq">Drive Link Generator FAQ</h2>
          <details open><summary>Why is my direct link not working?</summary><p>Most often, the file is still set to Restricted. Change its sharing permission to Anyone with the link, then generate a fresh link.</p></details>
          <details><summary>Does this work for files larger than 100MB?</summary><p>Yes, the direct link is created correctly. Google may still show its virus-scan warning before it downloads larger files; that security screen cannot be bypassed.</p></details>
          <details><summary>Do you store my Google Drive links or files?</summary><p>No. SnapTools does not store or access your Drive files. Your submitted URL is used only to produce the download-ready link.</p></details>
          <details><summary>Can I use it for Google Docs, Sheets, or Slides?</summary><p>This tool is best for downloadable files such as ZIPs, PDFs, images, and videos. Google Docs, Sheets, and Slides use their own export URLs and are better shared with their native options.</p></details>
        </section>
      </section>
    </div>
  </div>;
}
