import type { Metadata } from "next";
import "./globals.css";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const metadata: Metadata = {
  title: "Real Agri Solutions — Bulk Wholesale Agro-Inputs | Madhya Pradesh",
  description:
    "100% B2B wholesale bio-fertilizers, bio-pesticides, pesticides, plant growth regulators, and water-soluble fertilizers for Madhya Pradesh dealers and distributors. Backed by 35+ years of agricultural experience.",
  icons: {
    icon: `${basePath}/favicon.svg`,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
