'use client'

import { useState, useEffect } from 'react'
import { TemplateProps } from '@/types/template'
import { getItemsByTags } from '@/lib/contentHelpers'
import dynamic from 'next/dynamic'
import { useColorPalette } from '@/contexts/ColorPaletteContext'
import { useTheme } from '@/contexts/ThemeContext'

// WebGL particle scene (implemented with Three.js under the hood)
const WebGLScene3D = dynamic<{ primary: string; accent?: string; theme?: 'dark' | 'light' }>(() => import('@/components/templates/3d/WebGLScene3D'), {
  ssr: false,
  loading: () => <div className="w-full h-full bg-gradient-to-br from-black via-gray-950 to-black" />
})

export function ThreeDTemplate({ content }: TemplateProps) {
  const [mounted, setMounted] = useState(false)
  const heroHeadline = getItemsByTags(content, ['hero', 'headline'])[0]
  const heroSubheadline = getItemsByTags(content, ['hero', 'subheadline'])[0]
  const heroDescription = getItemsByTags(content, ['hero', 'description'])[0]
  const ctaButtons = getItemsByTags(content, ['cta'])
  const features = getItemsByTags(content, ['feature'])
  const { palette } = useColorPalette()
  const { theme } = useTheme()
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  return (
  <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-black dark:via-gray-950 dark:to-black text-gray-900 dark:text-white relative">
      {/* 3D Background Scene */}
      <div className="fixed inset-0 z-0 bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-black dark:via-gray-950 dark:to-black">
        {mounted ? (
          <WebGLScene3D primary={palette.primary} accent={palette.accent || palette.primary} theme={theme} />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-black dark:via-gray-950 dark:to-black" />
        )}
      </div>
      
      {/* Content Overlay */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="container mx-auto px-4 py-32 min-h-screen flex items-center justify-center">
          <div className="max-w-4xl text-center">
            {heroHeadline && (
              <h1 className="text-7xl md:text-8xl font-bold mb-8 bg-clip-text text-transparent drop-shadow-2xl"
                  style={{ backgroundImage: `linear-gradient(90deg, var(--color-primary), var(--color-accent))` }}>
                {heroHeadline.heading}
              </h1>
            )}
            
            {heroSubheadline && (
              <p className="text-3xl md:text-4xl text-gray-600 dark:text-purple-200 mb-8 drop-shadow-lg">
                {heroSubheadline.text}
              </p>
            )}
            
            {heroDescription && (
              <p className="text-xl text-gray-700 dark:text-purple-300 mb-12 max-w-3xl mx-auto drop-shadow-md">
                {heroDescription.text}
              </p>
            )}
            
            {ctaButtons.length > 0 && (
              <div className="flex gap-6 justify-center flex-wrap">
                {ctaButtons.map((cta) => (
                  <a
                    key={cta.id}
                    href={cta.href}
                    className={`px-10 py-5 rounded-2xl font-bold text-xl transition-all transform hover:scale-110 backdrop-blur-sm shadow-2xl ${
                      cta.priority === 1
                        ? 'text-white'
                        : 'bg-gray-900/5 border-2 border-gray-300 text-gray-900 hover:bg-gray-900/10 dark:bg-white/10 dark:border-white/30 dark:text-white dark:hover:bg-white/20'
                    }`}
                    style={cta.priority === 1 ? { backgroundImage: 'linear-gradient(90deg, var(--color-primary), var(--color-accent))' } : undefined}
                  >
                    {cta.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </section>
        
        {/* Features Section */}
        {features.length > 0 && (
          <section className="container mx-auto px-4 py-32">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, index) => (
                <div 
                  key={feature.id} 
                  className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all transform hover:-translate-y-4 shadow-2xl"
                  style={{ 
                    animationDelay: `${index * 150}ms`,
                    transform: `perspective(1000px) rotateY(${index % 2 === 0 ? '-' : ''}5deg)`
                  }}
                >
                  {feature.metadata?.icon && (
                    <div className="text-6xl mb-6">{feature.metadata.icon}</div>
                  )}
                  <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-300 to-purple-300 bg-clip-text text-transparent">
                    {feature.heading}
                  </h3>
                  <p className="text-purple-200 text-lg">{feature.text}</p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
