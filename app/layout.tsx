import type { Metadata } from "next";
import { Montserrat, Public_Sans } from "next/font/google";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

const head = Montserrat({ subsets: ["latin"], weight: ["500","600","700","800"], variable: "--font-head" });
const body = Public_Sans({ subsets: ["latin"], weight: ["400","500","600"], variable: "--font-body" });

export const metadata: Metadata = {
  metadataBase: new URL("https://gonext-step.com"),
  title: "Next Step Consulting — Zoho, Custom Software & Automation",
  description: "We implement Zoho, build custom web and mobile software, and wire your whole stack into one connected operation. Bilingual team, US time zones.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={head.variable + " " + body.variable}>
        {children}
        <SpeedInsights />
      </body>
    </html>
  );
}
