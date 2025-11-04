'use client'

import { getAllTemplates } from '@/lib/templateRegistry'
import { TemplateRegistration } from '@/types/template'
import { useTheme } from '@/contexts/ThemeContext'
import { useColorPalette } from '@/contexts/ColorPaletteContext'
import { useMemo, useState, useEffect } from 'react'

interface TemplateSwitcherProps {
  selectedTemplateId: string
  onTemplateChange: (templateId: string) => void
}

export function TemplateSwitcher({ selectedTemplateId, onTemplateChange }: TemplateSwitcherProps) {
  const templates = getAllTemplates()
  const { theme, toggleTheme } = useTheme()
  const { palette, setPrimary, setAccent } = useColorPalette()
  const [showPicker, setShowPicker] = useState<null | 'primary' | 'accent'>(null)
  const currentTemplate = useMemo(() => templates.find(t => t.metadata.id === selectedTemplateId), [templates, selectedTemplateId])
  const showAccent = currentTemplate?.metadata.palette === 'dual'
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  // Particle size control (only relevant/visible for 3D template)
  const [particleSize, setParticleSize] = useState<number>(10)
  const SLIDER_MIN = 6
  const SLIDER_MAX = 20
  const sizeKey = (mode: 'dark' | 'light') => `particles:size:${mode}`
  const touchedKey = (mode: 'dark' | 'light') => `particles:size:touched:${mode}`

  // Initialize or update particle size when mounted or theme changes
  useEffect(() => {
    if (!mounted) return
    try {
      const touched = localStorage.getItem(touchedKey(theme)) === '1'
      const savedRaw = localStorage.getItem(sizeKey(theme))
      if (touched && savedRaw) {
        const saved = Number(savedRaw)
        if (Number.isFinite(saved) && saved > 0) {
          setParticleSize(saved)
          if (selectedTemplateId === 'threeDimensional') {
            window.dispatchEvent(new CustomEvent('particles:size', { detail: saved }))
          }
          return
        }
      }
      // Not touched yet in this theme: apply auto default (min in dark, max in light)
      const auto = theme === 'dark' ? SLIDER_MIN : SLIDER_MAX
      setParticleSize(auto)
      localStorage.setItem(sizeKey(theme), String(auto))
      // Do not set touched flag here; only set on user interaction
      if (selectedTemplateId === 'threeDimensional') {
        window.dispatchEvent(new CustomEvent('particles:size', { detail: auto }))
      }
    } catch {
      // Fallback: set internal state only
      const auto = theme === 'dark' ? SLIDER_MIN : SLIDER_MAX
      setParticleSize(auto)
    }
  }, [mounted, theme, selectedTemplateId])

  const updateParticleSize = (val: number) => {
    setParticleSize(val)
    try {
      localStorage.setItem(sizeKey(theme), String(val))
      localStorage.setItem(touchedKey(theme), '1')
    } catch {}
    // Dispatch a custom event so the WebGL scene can update live
    window.dispatchEvent(new CustomEvent('particles:size', { detail: val }))
  }
  
  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-white/95 dark:bg-gray-950/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
              Template:
            </span>
            <select
              value={selectedTemplateId}
              onChange={(e) => onTemplateChange(e.target.value)}
              className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-medium focus:ring-2 focus:ring-gray-400 dark:focus:ring-gray-600 focus:outline-none cursor-pointer transition-colors"
            >
              {templates.map((template: TemplateRegistration) => (
                <option key={template.metadata.id} value={template.metadata.id}>
                  {template.metadata.name} ({template.metadata.complexity})
                </option>
              ))}
            </select>
            {/* Color selectors */}
            <div className="relative flex items-center gap-3">
              <button
                onClick={() => setShowPicker(showPicker === 'primary' ? null : 'primary')}
                className="w-8 h-8 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-center justify-center"
                title="Primary color"
                aria-label="Primary color"
                style={{ background: 'transparent' }}
              >
                <span className="block w-6 h-6 rounded-full" style={{ backgroundColor: mounted ? palette.primary : 'transparent' }} />
              </button>
              {showAccent && (
                <button
                  onClick={() => setShowPicker(showPicker === 'accent' ? null : 'accent')}
                  className="w-8 h-8 rounded-full border-2 border-gray-400 dark:border-gray-600 flex items-center justify-center"
                  title="Accent color"
                  aria-label="Accent color"
                  style={{ background: 'transparent' }}
                >
                  <span className="block w-6 h-6 rounded-full" style={{ backgroundColor: mounted ? (palette.accent || palette.primary) : 'transparent' }} />
                </button>
              )}

              {showPicker && (
                <div className="absolute top-10 left-0 z-50 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl p-3 shadow-xl flex items-center gap-3">
                  <input
                    type="color"
                    value={(showPicker === 'primary' ? palette.primary : (palette.accent || palette.primary))}
                    onChange={(e) => {
                      const val = e.target.value
                      if (showPicker === 'primary') setPrimary(val)
                      else setAccent(val)
                    }}
                    className="w-32 h-10 bg-transparent cursor-pointer"
                    aria-label={showPicker === 'primary' ? 'Pick primary color' : 'Pick accent color'}
                  />
                  <button
                    onClick={() => setShowPicker(null)}
                    className="px-3 py-1 rounded-md border border-gray-300 dark:border-gray-700 text-sm text-gray-700 dark:text-gray-200 hover:bg-gray-50 dark:hover:bg-gray-800"
                  >
                    Close
                  </button>
                </div>
              )}
            </div>
          </div>
          
          {/* Right-side controls */}
          <div className="flex items-center gap-4">
            {selectedTemplateId === 'threeDimensional' && (
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                <span>Particles</span>
                <input
                  type="range"
                  min={SLIDER_MIN}
                  max={SLIDER_MAX}
                  step={1}
                  value={particleSize}
                  onChange={(e) => updateParticleSize(Number(e.target.value))}
                  className="w-32 accent-gray-700 dark:accent-gray-300"
                  aria-label="Particle size"
                />
              </div>
            )}
            <button
            onClick={toggleTheme}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-700 bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors font-medium flex items-center gap-2"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span className="hidden sm:inline">Light</span>
              </>
            ) : (
              <>
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                </svg>
                <span className="hidden sm:inline">Dark</span>
              </>
            )}
            </button>
          </div>
        </div>
        
        {/* Template Description */}
        <div className="mt-2 text-sm text-gray-500 dark:text-gray-500">
          {templates.find((t: TemplateRegistration) => t.metadata.id === selectedTemplateId)?.metadata.description}
        </div>
      </div>
    </div>
  )
}
