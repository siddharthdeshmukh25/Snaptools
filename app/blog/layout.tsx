import type { Metadata } from "next";
const url = "https://snaptool.konetify.com/blog";
export const metadata: Metadata = { title: "SnapTools Blog | Practical Guides for Online Tools", description: "Read practical guides about online tools, file sharing, content creation, and productive digital workflows.", alternates: { canonical: url }, openGraph: { title: "SnapTools Blog", description: "Practical guides for better digital workflows.", url, siteName: "SnapTools", type: "website" }, twitter: { card: "summary", title: "SnapTools Blog", description: "Practical guides for better digital workflows." }, robots: { index: true, follow: true } };
export default function BlogLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
