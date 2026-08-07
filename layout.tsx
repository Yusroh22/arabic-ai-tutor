import type { Metadata } from "next";
import { Fraunces, Inter, Reem_Kufi, Noto_Naskh_Arabic } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  weight: ["400", "500", "600", "700"],
});

const reemKufi = Reem_Kufi({
  subsets: ["arabic"],
  variable: "--font-reem-kufi",
  weight: ["400", "500", "700"],
});

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ["arabic"],
  variable: "--font-naskh",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Hudā — Learn Arabic with your AI Tutor",
  description:
    "Learn, practise, and understand Arabic with a personal AI tutor that adapts to your level.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${fraunces.variable} ${inter.variable} ${reemKufi.variable} ${notoNaskh.variable} font-body antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
