import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RealAgriProducts — Bulk Wholesale Agro-Inputs | Madhya Pradesh",
  description:
    "100% B2B wholesale bio-fertilizers, bio-pesticides, pesticides, and PGR for Madhya Pradesh dealers and distributors. Backed by 35+ years of agricultural experience.",
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
