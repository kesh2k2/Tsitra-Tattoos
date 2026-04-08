import type { Metadata } from "next";
import { Geist, Geist_Mono, Jaini_Purva, Jacquard_24, Italiana } from "next/font/google";
import "./globals.css";
// AuthProvider එක import කරගන්න
import { AuthProvider } from "../context/AuthContext"; 

// 1. Existing Default Fonts
const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// 2. Your New Custom Fonts
const jaini = Jaini_Purva({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-jaini' 
});

const jacquard = Jacquard_24({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-jacquard' 
});

const italiana = Italiana({ 
  weight: '400', 
  subsets: ['latin'],
  variable: '--font-italiana' 
});

export const metadata: Metadata = {
  title: "Tsitra Tattoo Shop | Art That Lives On Skin",
  description: "Professional tattooing with a focus on detail, hygiene, and original design.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body
        className={`
          ${geistSans.variable} 
          ${geistMono.variable} 
          ${jaini.variable} 
          ${jacquard.variable} 
          ${italiana.variable} 
          antialiased min-h-full flex flex-col bg-black text-white
        `}
      >
        {/* AuthProvider එකෙන් children ව wrap කරන්න */}
        <AuthProvider>
          {children}
        </AuthProvider>
      </body>
    </html>
  );
}