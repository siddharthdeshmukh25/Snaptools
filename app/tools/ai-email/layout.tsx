import type { Metadata } from "next";

const pageUrl = "https://snaptool.konetify.com/tools/ai-email";

export const metadata: Metadata = {
  title: "AI Cold Email Writer | Free Email Generator | SnapTools",
  description: "Create a persuasive B2B cold email with an AI email writer. Generate a subject line and outreach copy from your offer in seconds.",
  alternates: { canonical: pageUrl },
  keywords: ["AI cold email writer", "cold email generator", "AI email generator", "B2B outreach email"],
  openGraph: { title: "AI Cold Email Writer", description: "Generate clear B2B outreach emails and subject lines from your offer.", url: pageUrl, siteName: "SnapTools", type: "website" },
  twitter: { card: "summary", title: "AI Cold Email Writer | SnapTools", description: "Generate B2B cold email copy and subject lines in seconds." },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "SnapTools AI Cold Email Writer",
  url: pageUrl,
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  description: "A free AI tool that writes B2B cold emails and subject lines from a business offer or pitch.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function AIEmailLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}</>;
}
