import React from "react"
import type { Metadata } from 'next'
import { Inter, JetBrains_Mono } from 'next/font/google'
import { ThemeProvider } from '@/components/theme-provider'
import RtfBackground from '@/components/ui/rtf-background'
import CustomCursor from '@/components/ui/custom-cursor'
import './globals.css'

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-inter",
  display: "swap",
});
const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: 'joseph | developer',
  description: 'Full-Stack Software Engineer specializing in building exceptional digital experiences. Explore my projects, skills, and experience.',
  keywords: ['Full-Stack Developer', 'Software Engineer', 'React', 'Next.js', 'TypeScript', 'Web Development'],
  authors: [{ name: 'joseph | developer' }],
  openGraph: {
    title: 'joseph | developer',
    description: 'Full-Stack Software Engineer specializing in building exceptional digital experiences.',
    type: 'website',
  },
  generator: 'v0.app',
  generator: 'v0.app',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className={`${inter.className} font-sans antialiased bg-background text-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem={false}
          disableTransitionOnChange={false}
        >
          <RtfBackground />
          <CustomCursor />
          <div className="relative z-10">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-primary focus:text-primary-foreground focus:rounded-md focus:outline-none"
            >
              Skip to main content
            </a>
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
