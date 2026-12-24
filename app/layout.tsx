import type { Metadata } from "next"
import { Barlow, Barlow_Condensed } from "next/font/google"
import "./globals.css"

const body = Barlow({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-body" })
const display = Barlow_Condensed({ subsets: ["latin"], weight: ["500", "600"], variable: "--font-display" })

export const metadata: Metadata = {
  title: "Forge Fitness",
  description: "A gym with free weights, small classes and coaching. See today's classes and compare memberships.",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${body.variable} ${display.variable}`}>
      <body>{children}</body>
    </html>
  )
}
