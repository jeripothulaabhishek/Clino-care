import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Clino Premium Cleaning | High-Trust Office & Commercial Services",
  description: "High-trust, fully insured, background-checked commercial & residential cleaning services serving London, UK and Toronto & the GTA.",
  metadataBase: new URL("https://clinoclean.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Clino Commercial Cleaning Services",
    description: "Premium, high-trust commercial & residential cleaning services. Fully insured and background checked.",
    url: "https://clinoclean.com",
    siteName: "Clino Cleaning Services",
    locale: "en_GB",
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
      className={`${jakarta.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col font-sans bg-brand-blue-50 text-brand-slate-900">
        {children}
      </body>
    </html>
  );
}
