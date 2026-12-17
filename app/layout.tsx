import type { Metadata, Viewport } from "next";
import { Cinzel, DM_Sans } from "next/font/google";
import "./globals.css";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "KES Samrat Championship Trophy 2027 | Khar Education Society",
  description:
    "KES Samrat Championship Trophy — 5th to 8th January 2027 at Khar West, Mumbai. Organised by Khar Education Society. Register now!",
  icons: { icon: "/kes-logo.png" },
  openGraph: {
    title: "KES Samrat Championship Trophy 2027",
    description: "5th – 8th January 2027 · Khar West, Mumbai. Register now!",
    images: ["/samrat-logo.png"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0a1233",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
