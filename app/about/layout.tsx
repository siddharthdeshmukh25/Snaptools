import type { Metadata } from "next";
const url = "https://snaptool.konetify.com/about";
export const metadata: Metadata = { title: "About SnapTools | Fast, Simple Online Tools", description: "Learn about SnapTools and our mission to make useful online tools fast, clear, and accessible for everyone.", alternates: { canonical: url }, openGraph: { title: "About SnapTools", description: "Useful online tools without the fuss.", url, siteName: "SnapTools", type: "website" }, twitter: { card: "summary", title: "About SnapTools", description: "Useful online tools without the fuss." }, robots: { index: true, follow: true } };
export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
