import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LanguageProvider } from "@/contexts/LanguageContext";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Kalaranna 42 Korteriühistu | Apartment Association Tallinn",
  description: "Kalaranna 42 korteriühistu Tallinna Põhja-Tallinna linnaosas. Качественная жилая среда в центре Таллинна. Apartment association providing modern living environment in Tallinn.",
  keywords: [
    "Kalaranna 42",
    "korteriühistu", 
    "товарищество",
    "apartment association",
    "Tallinn",
    "Põhja-Tallinn",
    "kodukord",
    "правила внутреннего распорядка",
    "juhatus",
    "правление",
    "näidud",
    "показания",
    "Estonia",
    "Эстония"
  ],
  authors: [{ name: "Kalaranna 42 Korteriühistu" }],
  creator: "Kalaranna 42 Korteriühistu",
  publisher: "Kalaranna 42 Korteriühistu",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://kalaranna42.ee"),
  alternates: {
    languages: {
      "et-EE": "/",
      "ru-RU": "/",
    },
  },
  openGraph: {
    title: "Kalaranna 42 Korteriühistu | Apartment Association Tallinn",
    description: "Modern apartment association in Tallinn providing quality living environment for residents. Современное товарищество в Таллинне.",
    url: "https://kalaranna42.ee",
    siteName: "Kalaranna 42 Korteriühistu",
    locale: "et_EE",
    alternateLocale: "ru_RU",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Kalaranna 42 Korteriühistu | Apartment Association Tallinn",
    description: "Modern apartment association in Tallinn providing quality living environment for residents.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-white dark:bg-slate-900 transition-colors`}
      >
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
