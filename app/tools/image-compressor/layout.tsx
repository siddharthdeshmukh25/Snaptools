import type { Metadata } from "next";

const pageUrl = "https://snaptool.konetify.com/tools/image-compressor";

export const metadata: Metadata = {
  title: "Free Image Compressor for JPG, PNG & WebP | SnapTools",
  description: "Compress JPG, PNG, and WebP images in your browser. Reduce image file size while keeping quality, with no upload required.",
  alternates: { canonical: pageUrl },
  keywords: ["image compressor", "compress JPG", "compress PNG", "compress WebP", "reduce image size"],
  openGraph: { title: "Free Image Compressor for JPG, PNG & WebP", description: "Reduce image file size directly in your browser.", url: pageUrl, siteName: "SnapTools", type: "website" },
  twitter: { card: "summary", title: "Free Image Compressor | SnapTools", description: "Compress JPG, PNG, and WebP files in your browser." },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SnapTools Image Compressor",
  url: pageUrl,
  applicationCategory: "UtilitiesApplication",
  operatingSystem: "Any",
  description: "A free browser-based image compressor for JPG, PNG, and WebP files.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function ImageCompressorLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}</>;
}
