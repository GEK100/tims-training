import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://tims-training.vercel.app"),
  title: "Tim's Training | Personal Training in Holwell, Hertfordshire",
  description:
    "Personal training in the fields of Holwell, Hertfordshire. Indoor and outdoor sessions with Tim Hines, Strength and Conditioning Coach for Hertfordshire Crusaders Rugby League Club. One-to-one, couples, and group training for all ages and abilities.",
  openGraph: {
    title: "Tim's Training | Personal Training in Holwell, Hertfordshire",
    description:
      "Personal training in the fields of Holwell, Hertfordshire. Indoor and outdoor sessions with Tim Hines.",
    images: ["/images/hero/sunrise-fields.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="bg-cream text-text antialiased">{children}</body>
    </html>
  );
}
