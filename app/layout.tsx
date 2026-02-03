import React from "react"
import type { Metadata } from 'next'
import { JetBrains_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains-mono" });

export const metadata: Metadata = {
  title: 'Simarjeet Singh | Founding Engineer',
  description: 'Founding Engineer at Cognera Health. Building AI-powered healthcare products and scalable cloud infrastructure.',
  keywords: ['Software Engineer', 'Founding Engineer', 'Full Stack Developer', 'AI', 'Healthcare Tech'],
  authors: [{ name: 'Simarjeet Singh' }],
  openGraph: {
    title: 'Simarjeet Singh | Founding Engineer',
    description: 'Founding Engineer at Cognera Health. Building AI-powered healthcare products and scalable cloud infrastructure.',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className={`${jetbrainsMono.variable} font-mono antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
