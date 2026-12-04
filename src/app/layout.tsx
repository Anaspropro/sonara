import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "SONARA ONE — Hear Beyond Limits",
  description:
    "Concept showcase for SONARA ONE, a flagship wireless spatial-audio headphone featuring adaptive noise cancellation, 60-hour battery endurance, and machined aluminium finishes.",
  openGraph: {
    title: "SONARA ONE — Hear Beyond Limits",
    description:
      "Precision-engineered sound. Immersive by nature. Explore the SONARA ONE spatial-audio headphone concept.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable}`}
    >
      <body className="bg-void text-text antialiased selection:bg-electric selection:text-white">
        {children}
      </body>
    </html>
  );
}
