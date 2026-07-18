import type { Metadata } from "next";
const url = "https://snaptool.konetify.com/contact";
export const metadata: Metadata = { title: "Contact SnapTools | Questions and Feedback", description: "Contact SnapTools with a question, feature request, feedback, or an idea for a useful new online tool.", alternates: { canonical: url }, openGraph: { title: "Contact SnapTools", description: "Questions, feedback, and tool ideas are welcome.", url, siteName: "SnapTools", type: "website" }, twitter: { card: "summary", title: "Contact SnapTools", description: "Questions, feedback, and tool ideas are welcome." }, robots: { index: true, follow: true } };
export default function ContactLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
