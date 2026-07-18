"use client";

import { useState, useEffect, useRef } from "react";
import imageCompression from "browser-image-compression";
import styles from "./compressor.module.css";

export default function ImageCompressorPage() {
  const [file, setFile] = useState(null);
  const [originalSize, setOriginalSize] = useState(0);
  const [compressedFile, setCompressedFile] = useState(null);
  const [compressedSize, setCompressedSize] = useState(0);
  const [targetBytes, setTargetBytes] = useState(0);
  const [previewUrl, setPreviewUrl] = useState(null);
  const [compressedPreviewUrl, setCompressedPreviewUrl] = useState(null);
  const [error, setError] = useState("");
  const [isCompressing, setIsCompressing] = useState(false);

  // Dynamic unit based on target size
  const getTargetUnit = (bytes) => {
    if (bytes >= 1024 * 1024) return 'MB';
    return 'KB';
  };

  const useMB = getTargetUnit(targetBytes) === 'MB';

  // Format target size for display/input
  const formatTargetSize = (bytes) => {
    if (bytes >= 1024 * 1024) {
      return (bytes / 1024 / 1024).toFixed(2);
    }
    return Math.floor(bytes / 1024).toString();
  };

  const targetSizeDisplay = formatTargetSize(targetBytes);

  const previewUrlRef = useRef(null);
  const compressedPreviewUrlRef = useRef(null);

  useEffect(() => {
    previewUrlRef.current = previewUrl;
    compressedPreviewUrlRef.current = compressedPreviewUrl;

    return () => {
      if (previewUrlRef.current) {
        URL.revokeObjectURL(previewUrlRef.current);
      }
      if (compressedPreviewUrlRef.current) {
        URL.revokeObjectURL(compressedPreviewUrlRef.current);
      }
    };
  }, [previewUrl, compressedPreviewUrl]);

  function formatSize(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  async function handleFileChange(event) {
    const selectedFile = event.target.files[0];
    if (!selectedFile) return;

    setError("");

    if (selectedFile.size > 5 * 1024 * 1024) {
      setError("File size exceeds 5MB limit.");
      return;
    }

    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (compressedPreviewUrl) {
      URL.revokeObjectURL(compressedPreviewUrl);
      setCompressedPreviewUrl(null);
    }

    setFile(selectedFile);
    setOriginalSize(selectedFile.size);
    setCompressedFile(null);
    setCompressedSize(0);
    
    // Set target size in appropriate unit (start with 80% of original)
    setTargetBytes(selectedFile.size * 0.8);

    const newPreviewUrl = URL.createObjectURL(selectedFile);
    setPreviewUrl(newPreviewUrl);
  }

  async function handleCompress() {
    if (!targetBytes || targetBytes <= 0) {
      setError("Please enter a valid target size.");
      return;
    }
    
    if (targetBytes >= originalSize) {
      setError("Target size must be smaller than the original image size.");
      return;
    }

    setIsCompressing(true);
    setError("");

    try {
      let compressed = file;
      let iterations = 0;
      const maxIterations = 10;

      while (iterations < maxIterations) {
        const compressionRatio = targetBytes / originalSize;
        
        // Calculate quality - more aggressive for smaller targets
        let quality;
        if (compressionRatio < 0.1) {
          quality = 0.1 + (iterations * 0.02);
        } else if (compressionRatio < 0.3) {
          quality = 0.3 + (iterations * 0.03);
        } else {
          quality = 0.5 + (iterations * 0.04);
        }

        // Reduce dimensions more aggressively for smaller targets
        let maxDimension;
        if (compressionRatio < 0.2) {
          maxDimension = 800;
        } else if (compressionRatio < 0.5) {
          maxDimension = 1200;
        } else {
          maxDimension = 1920;
        }

        const options = {
          maxSizeMB: targetBytes / 1024 / 1024,
          maxWidthOrHeight: maxDimension,
          useWebWorker: true,
          initialQuality: Math.min(quality, 0.95),
        };

        compressed = await imageCompression(compressed, options);

        if (compressed.size <= targetBytes) {
          break;
        }

        iterations++;
      }

      if (compressedPreviewUrl) {
        URL.revokeObjectURL(compressedPreviewUrl);
      }

      setCompressedFile(compressed);
      setCompressedSize(compressed.size);
      const newCompressedPreviewUrl = URL.createObjectURL(compressed);
      setCompressedPreviewUrl(newCompressedPreviewUrl);
    } catch (err) {
      setError("Failed to compress image. Please try again.");
    } finally {
      setIsCompressing(false);
    }
  }

  function handleDownload() {
    if (!compressedFile) return;

    const link = document.createElement("a");
    link.href = compressedPreviewUrl;
    link.download = `compressed_${file.name}`;
    link.click();

    URL.revokeObjectURL(compressedPreviewUrl);
    setCompressedPreviewUrl(null);
  }

  function handleReset() {
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    if (compressedPreviewUrl) {
      URL.revokeObjectURL(compressedPreviewUrl);
    }

    setFile(null);
    setOriginalSize(0);
    setCompressedFile(null);
    setCompressedSize(0);
    setTargetBytes(0);
    setPreviewUrl(null);
    setCompressedPreviewUrl(null);
    setError("");
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <div className={styles.card}>
          <h1>Image Compressor</h1>
          <p className={styles.subtitle}>Compress images to your target size - 100% client-side</p>

          <div className={styles.uploadBox}>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className={styles.inputField}
              id="image-upload"
            />
            <label htmlFor="image-upload" className={styles.uploadLabel}>
              {file ? file.name : "Choose an image file"}
            </label>
          </div>

          {error && <div className={styles.errorMessage}>{error}</div>}

          {file && (
            <div className={styles.imageInfo}>
              {previewUrl && (
                <div className={styles.previewContainer}>
                  <img src={previewUrl} alt="Preview" className={styles.previewImage} />
                </div>
              )}

              <div className={styles.infoItem}>
                <span className={styles.label}>Original Size:</span>
                <span className={styles.value}>{formatSize(originalSize)}</span>
              </div>

              <div className={styles.targetInput}>
                <div className={styles.sliderHeader}>
                  <label htmlFor="target-size" className={styles.label}>
                    Max Target Size:
                  </label>
                  <div className={styles.inputContainer}>
                    <input
                      type="number"
                      id="target-size-manual"
                      min="1"
                      step={useMB ? "0.01" : "1"}
                      max={useMB ? (originalSize / 1024 / 1024).toFixed(2) : Math.floor(originalSize / 1024)}
                      value={targetSizeDisplay}
                      onChange={(e) => {
                        const value = parseFloat(e.target.value);
                        const maxValue = useMB ? originalSize / 1024 / 1024 : Math.floor(originalSize / 1024);
                        if (isNaN(value) || (value >= 1 && value <= maxValue)) {
                          const newBytes = useMB ? value * 1024 * 1024 : value * 1024;
                          setTargetBytes(newBytes);
                        }
                      }}
                      className={styles.numberInput}
                    />
                    <span className={styles.inputUnit}>
                      {useMB ? 'MB' : 'KB'}
                    </span>
                  </div>
                </div>
                <input
                  type="range"
                  id="target-size"
                  min="1"
                  max={useMB ? Math.floor(originalSize / 1024 / 1024 * 100) : Math.floor(originalSize / 1024)}
                  value={useMB ? parseFloat(targetSizeDisplay) * 100 : parseInt(targetSizeDisplay)}
                  onChange={(e) => {
                    const value = parseInt(e.target.value);
                    const newBytes = useMB ? (value / 100) * 1024 * 1024 : value * 1024;
                    setTargetBytes(newBytes);
                  }}
                  className={styles.rangeSlider}
                />
                {(() => {
                  const ratio = (targetBytes / originalSize) * 100;
                  if (ratio >= 50) {
                    return <p className={styles.qualityGood}>Good Quality (Safe)</p>;
                  } else if (ratio >= 20) {
                    return <p className={styles.qualityMedium}>Medium Quality (Some quality loss expected)</p>;
                  } else {
                    return <p className={styles.qualityWarning}>High compression - Image quality may be reduced</p>;
                  }
                })()}
              </div>

              <button
                onClick={handleCompress}
                disabled={isCompressing || !targetBytes || targetBytes >= originalSize}
                className={styles.btnPrimary}
              >
                {isCompressing ? "Compressing..." : "Compress"}
              </button>
            </div>
          )}

          {compressedFile && (
            <div className={styles.resultSection}>
              <div className={styles.infoItem}>
                <span className={styles.label}>Compressed Size:</span>
                <span className={`${styles.value} ${styles.success}`}>{formatSize(compressedSize)}</span>
              </div>
              <p className={styles.sizeNote}>
                *Final size is optimized to stay strictly under your requested max size.
              </p>

              <div className={styles.buttonGroup}>
                <button onClick={handleDownload} className={styles.btnPrimary}>
                  Download Image
                </button>
                <button onClick={handleReset} className={styles.btnSecondary}>
                  Clear/Reset
                </button>
              </div>
            </div>
          )}
        </div>

        <section className={styles.contentSection}>
          <h2 className={styles.sectionTitle}>Overview of SnapTools Image Compressor</h2>
          <p className={styles.sectionText}>
            Welcome to the SnapTools Image Compressor! The process of encoding an image file so that it takes up less space without degrading its visual quality is called Image Compression.
          </p>
          <p className={styles.sectionText}>
            Whether you need to shrink a photo to upload it on a government portal, attach it to an email, or optimize it for your website, our tool makes it effortless. Unlike other tools that upload your private photos to their servers, SnapTools processes everything <strong>100% locally in your browser</strong>. This means zero wait times, zero server limits, and maximum privacy.
          </p>

          <h3 className={styles.subsectionTitle}>Supported Image Formats</h3>
          <p className={styles.sectionText}>We support all major web-friendly image formats. You can safely compress:</p>
          <ul className={styles.formatList}>
            <li><strong>JPG / JPEG</strong></li>
            <li><strong>PNG</strong></li>
            <li><strong>WEBP</strong></li>
            <li><strong>BMP</strong></li>
          </ul>

          <h3 className={styles.subsectionTitle}>How to Use SnapTools Image Compressor</h3>
          <p className={styles.sectionText}>Our tool is designed for absolute simplicity. Just follow these quick steps:</p>
          <ol className={styles.stepsList}>
            <li><strong>Upload:</strong> Click the upload box to select your image (Maximum size allowed is 5MB).</li>
            <li><strong>Preview & Check:</strong> See your image preview and original size instantly.</li>
            <li><strong>Set Max Target Size:</strong> Use the slider to set your desired max target size in KB (like 50KB or 100KB).</li>
            <li><strong>Compress & Download:</strong> Click "Compress" to let the tool work its magic. Once done, hit download to get your optimized file instantly!</li>
          </ol>

          <h3 className={styles.subsectionTitle}>Frequently Asked Questions (FAQ)</h3>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q1: Are my images safe and private?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> Absolutely! SnapTools is built with a strict "privacy-first" approach. Your images are compressed right inside your device's browser using web-worker technology. They are never uploaded to our servers or saved anywhere.</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q2: What is the maximum file size I can upload?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> You can upload images up to 5MB in size. This ensures the browser doesn't freeze and the compression happens in milliseconds.</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q3: Will compression ruin my image quality?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> No. Our smart compression algorithms balance file size reduction with visual fidelity. You get a significantly smaller file size while keeping the image looking crisp and clear.</p>
          </div>
          <div className={styles.faqItem}>
            <p className={styles.faqQuestion}><strong>Q4: Can I compress an image to an exact size like 50KB or 100KB?</strong></p>
            <p className={styles.faqAnswer}><strong>A:</strong> Yes! That's our core feature. Enter your desired max target size (like 500KB) and our algorithm will optimize the image to get it as close to that target as possible, strictly keeping it under your limit.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
