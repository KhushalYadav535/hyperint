import type React from "react"
import type { Metadata } from "next"
import { Inter, JetBrains_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  title: "Maska Peanut Butter - Premium Chatpata | Order Online",
  description:
    "Authentic Indian chatpata peanut butter with zero added sugar. Made from 100% roasted peanuts. Trusted by 50K+ customers. Real reviews, free shipping above ₹500.",
  keywords: "peanut butter, Indian food, healthy snacks, protein, zero sugar, chatpata, masala",
  authors: [{ name: "Maska" }],
  openGraph: {
    title: "Maska Peanut Butter - Premium Chatpata",
    description: "Authentic Indian chatpata peanut butter with zero added sugar",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Maska Peanut Butter - Premium Chatpata",
    description: "Authentic Indian chatpata peanut butter with zero added sugar",
  },
  robots: {
    index: true,
    follow: true,
  },
  generator: "Next.js",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
