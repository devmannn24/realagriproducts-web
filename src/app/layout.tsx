import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "RealAgriProducts — Bulk Wholesale Agro-Inputs | Madhya Pradesh",
  description:
    "100% B2B wholesale bio-fertilizers, bio-pesticides, pesticides, and PGR for Madhya Pradesh dealers and distributors. Backed by 35+ years of agricultural experience.",
  icons: {
    icon: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24' fill='none'%3E%3Crect width='24' height='24' rx='5' fill='%231E2225'/%3E%3Cpath d='M12 19V8M12 12c-3 0-5.5-2-5.5-5 3 0 5.5 2 5.5 5Zm0-1.5c3 0 5.5-2 5.5-5-3 0-5.5 2-5.5 5Z' stroke='%23D4A24C' stroke-width='1.8' stroke-linecap='round' stroke-linejoin='round'/%3E%3Cpath d='M6 19h12' stroke='%23D4A24C' stroke-width='1.8' stroke-linecap='round'/%3E%3C/svg%3E",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
