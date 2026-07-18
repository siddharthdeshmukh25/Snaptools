import type { Metadata } from "next";
const url = "https://snaptool.konetify.com/privacy-policy";
export const metadata: Metadata = { title: "Privacy Policy | SnapTools", description: "Read the SnapTools privacy policy and learn how information is handled when you use our online tools.", alternates: { canonical: url }, openGraph: { title: "SnapTools Privacy Policy", description: "How SnapTools handles information and privacy.", url, siteName: "SnapTools", type: "website" }, robots: { index: true, follow: true } };
export default function PrivacyPolicyLayout({ children }: Readonly<{ children: React.ReactNode }>) { return children; }
