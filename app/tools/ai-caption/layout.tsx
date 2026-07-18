import type { Metadata } from "next";

const pageUrl = "https://snaptool.konetify.com/tools/ai-caption";

export const metadata: Metadata = {
  title: "AI Caption & Hashtag Generator | SnapTools",
  description: "Generate ready-to-post social media captions with hashtags and a separate hashtag-only list from any topic. Free AI caption and hashtag generator for creators.",
  alternates: { canonical: pageUrl },
  keywords: ["AI caption generator", "AI hashtag generator", "hashtag generator", "Instagram caption generator", "Instagram hashtag generator", "social media caption generator"],
  openGraph: { title: "AI Caption & Hashtag Generator", description: "Create captions with hashtags or copy a separate hashtag-only list from one topic.", url: pageUrl, siteName: "SnapTools", type: "website" },
  twitter: { card: "summary", title: "AI Caption & Hashtag Generator | SnapTools", description: "Create captions with hashtags or a hashtag-only list in seconds." },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SnapTools AI Caption & Hashtag Generator",
  url: pageUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  description: "A free AI tool for generating social media captions with hashtags and separate hashtag-only lists from a topic.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function AICaptionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}</>;
}
