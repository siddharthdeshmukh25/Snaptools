import type { Metadata } from "next";

const pageUrl = "https://snaptool.konetify.com/tools/drive-link";

export const metadata: Metadata = {
  title: "Google Drive Direct Download Link Generator | SnapTools",
  description: "Convert a Google Drive share link into a direct download link. Free, fast, and no sign-up required.",
  alternates: { canonical: pageUrl },
  keywords: ["Google Drive direct download link", "Google Drive link generator", "Google Drive download link", "direct download link generator"],
  openGraph: { title: "Google Drive Direct Download Link Generator", description: "Turn a Google Drive share link into a download-ready link in seconds.", url: pageUrl, siteName: "SnapTools", type: "website" },
  twitter: { card: "summary", title: "Google Drive Direct Download Link Generator | SnapTools", description: "Create a direct-download URL from a Google Drive share link in seconds." },
  robots: { index: true, follow: true },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    { "@type": "WebApplication", name: "SnapTools Drive Link Generator", url: pageUrl, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", description: "A free utility that converts Google Drive share links into direct download links.", offers: { "@type": "Offer", price: "0", priceCurrency: "USD" } },
    { "@type": "FAQPage", mainEntity: [
      { "@type": "Question", name: "Why is my direct link not working?", acceptedAnswer: { "@type": "Answer", text: "Make sure the Google Drive file is shared with Anyone with the link. Restricted files cannot be downloaded by visitors." } },
      { "@type": "Question", name: "Does this tool work for files over 100MB?", acceptedAnswer: { "@type": "Answer", text: "The link is generated correctly, but Google may display its virus-scan warning before downloading larger files." } },
      { "@type": "Question", name: "Do you store my Google Drive links or files?", acceptedAnswer: { "@type": "Answer", text: "No. SnapTools does not store or access your Google Drive files. The submitted link is only used to create the download-ready URL." } },
    ] },
  ],
};

export default function DriveLinkLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />{children}</>;
}
