import type { Metadata } from "next";
import { DM_Sans } from "next/font/google";
import "./globals.css";
import { leadConfig } from "@/data/leadConfig";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: leadConfig.seo.title,
  description: leadConfig.seo.description,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} h-full antialiased`}>
      <body className="min-h-full bg-[#fafaf8] text-[#111111] selection:bg-[#0D2446] selection:text-white">
        {children}
      </body>
    </html>
  );
}
