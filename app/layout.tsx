import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Forge Fitness',
  description: 'A gym site with membership plans, class stats, testimonials and contact details.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
