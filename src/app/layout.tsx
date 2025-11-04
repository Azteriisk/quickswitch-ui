import type { Metadata } from 'next'
import './globals.css'
import { ThemeProvider } from '@/contexts/ThemeContext'
import { ColorPaletteProvider } from '@/contexts/ColorPaletteContext'

export const metadata: Metadata = {
  title: 'Modern UI Showcase',
  description: 'Showcase of modern UI templates with shared content',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className="dark">
      <body>
        <ThemeProvider>
          <ColorPaletteProvider>
            {children}
          </ColorPaletteProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
