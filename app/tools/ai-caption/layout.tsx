import type { Metadata } from "next";

const pageUrl = "https://snaptool.konetify.com/tools/ai-caption";

export const metadata: Metadata = {
  title: "AI Caption & Hashtag Generator | SnapTools",
  description: "Generate engaging social media captions and relevant hashtags from any topic. Free AI caption generator for creators and brands.",
  alternates: { canonical: pageUrl },
  keywords: ["AI caption generator", "hashtag generator", "Instagram caption generator", "social media caption generator"],
  openGraph: { title: "AI Caption & Hashtag Generator", description: "Create social media captions and hashtags from a single topic.", url: pageUrl, siteName: "SnapTools", type: "website" },
  twitter: { card: "summary", title: "AI Caption & Hashtag Generator | SnapTools", description: "Create engaging captions and hashtags in seconds." },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SnapTools AI Caption & Hashtag Generator",
  url: pageUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  description: "A free AI tool for generating social media captions and relevant hashtags from a topic.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function AICaptionLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}</>;
}
