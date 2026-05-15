import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Tushar Choudhary | Backend Developer & AI Engineer",
  description: "Passionate Backend Developer specializing in Python, Django, FastAPI, AI/ML integration, and scalable backend systems.",
  keywords: ["Backend Developer", "AI Engineer", "Python", "Django", "FastAPI", "Machine Learning", "Portfolio"],
  authors: [{ name: "Tushar Choudhary" }],
  openGraph: {
    title: "Tushar Choudhary | Backend Developer & AI Engineer",
    description: "Building scalable backend systems and intelligent automation solutions",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.variable} font-sans min-h-screen antialiased`}>
        {children}
      </body>
    </html>
  );
}