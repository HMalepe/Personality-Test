import type { Metadata } from "next";
import { Fraunces, Work_Sans } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-fraunces",
});

const workSans = Work_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-work-sans",
});

const siteUrl = process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Energy Compass",
  description:
    "A 25-question, forced-choice personality quiz rooted in the DISC behavioral-style tradition — a quiet, honest look at how you move through the world.",
  openGraph: {
    title: "Energy Compass",
    description: "A forced-choice quiz in the DISC behavioral-style tradition. Twenty-five questions, no wrong answers.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Energy Compass",
    description: "A forced-choice quiz in the DISC behavioral-style tradition. Twenty-five questions, no wrong answers.",
  },
};

const themeInitScript = `
  try {
    var t = localStorage.getItem('energy-compass-theme');
    document.documentElement.setAttribute('data-theme', t === 'light' ? 'light' : 'dark');
  } catch (e) {}
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${fraunces.variable} ${workSans.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="font-body min-h-screen" suppressHydrationWarning>
        <div className="aurora" aria-hidden>
          <span />
        </div>
        {children}
      </body>
    </html>
  );
}
