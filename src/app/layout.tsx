import type { Metadata } from "next";
import { Syne, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const syne = Syne({
  subsets: ["latin"],
  variable: "--font-syne",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Alex Rivera | AI & Full-Stack Architect | Interactive Portfolio",
  description:
    "Next-generation interactive portfolio built with glassmorphism, 3D Canvas visual effects, and AI sign language computer vision showcase.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth dark">
      <body
        className={`${syne.variable} ${jakarta.variable} ${jetbrains.variable} bg-[#080b14] text-gray-100 antialiased selection:bg-violet-500/30 selection:text-white`}
      >
        {children}
      </body>
    </html>
  );
}
