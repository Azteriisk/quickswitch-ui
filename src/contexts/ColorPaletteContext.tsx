'use client'

import { createContext, useContext, useEffect, useMemo, useState, ReactNode, useLayoutEffect } from 'react'

export type PaletteMode = 'single' | 'dual'

export interface ColorPalette {
  primary: string
  accent?: string
  mode: PaletteMode
}

interface ColorPaletteContextType {
  palette: ColorPalette
  setPrimary: (hex: string) => void
  setAccent: (hex: string) => void
  setMode: (mode: PaletteMode) => void
}

const DEFAULT_PRIMARY = '#1446A0' // deep blue
const DEFAULT_ACCENT = '#C4D7F2' // soft light blue

const ColorPaletteContext = createContext<ColorPaletteContextType | undefined>(undefined)

export function ColorPaletteProvider({ children, initialMode = 'dual' as PaletteMode }: { children: ReactNode, initialMode?: PaletteMode }) {
  const normalizeHex = (hex: string | null | undefined, fallback: string) => {
    if (!hex) return fallback
    let h = hex.trim()
    if (!h.startsWith('#')) h = `#${h}`
    if (h.length === 4) {
      // #abc -> #aabbcc
      h = `#${h[1]}${h[1]}${h[2]}${h[2]}${h[3]}${h[3]}`
    }
    const re = /^#([0-9a-fA-F]{6})$/
    const m = h.match(re)
    return m ? `#${m[1].toUpperCase()}` : fallback
  }
  const [primary, setPrimary] = useState<string>(() => {
    if (typeof window === 'undefined') return DEFAULT_PRIMARY
    return normalizeHex(localStorage.getItem('palette:primary'), DEFAULT_PRIMARY)
  })
  const [accent, setAccent] = useState<string>(() => {
    if (typeof window === 'undefined') return DEFAULT_ACCENT
    return normalizeHex(localStorage.getItem('palette:accent'), DEFAULT_ACCENT)
  })
  const [mode, setModeState] = useState<PaletteMode>(() => {
    if (typeof window === 'undefined') return initialMode
    return (localStorage.getItem('palette:mode') as PaletteMode) || initialMode
  })

  const palette = useMemo<ColorPalette>(() => ({ primary, accent, mode }), [primary, accent, mode])

  // Ensure CSS variables are set before first paint and state matches persisted values
  useLayoutEffect(() => {
    if (typeof window === 'undefined') return
    const savedPrimary = normalizeHex(localStorage.getItem('palette:primary'), DEFAULT_PRIMARY)
    const savedAccent = normalizeHex(localStorage.getItem('palette:accent'), DEFAULT_ACCENT)
    setPrimary(savedPrimary)
    setAccent(savedAccent)
    const root = document.documentElement
    root.style.setProperty('--color-primary', savedPrimary)
    root.style.setProperty('--color-accent', savedAccent || savedPrimary)
  }, [])

  useEffect(() => {
    const root = document.documentElement
    root.style.setProperty('--color-primary', primary)
    root.style.setProperty('--color-accent', accent || primary)
    if (typeof window !== 'undefined') {
      localStorage.setItem('palette:primary', primary)
      localStorage.setItem('palette:accent', accent || '')
    }
  }, [primary, accent])

  useEffect(() => {
    localStorage.setItem('palette:mode', mode)
  }, [mode])

  const setMode = (m: PaletteMode) => setModeState(m)

  return (
    <ColorPaletteContext.Provider value={{ palette, setPrimary, setAccent, setMode }}>
      {children}
    </ColorPaletteContext.Provider>
  )
}

export function useColorPalette() {
  const ctx = useContext(ColorPaletteContext)
  if (!ctx) throw new Error('useColorPalette must be used within a ColorPaletteProvider')
  return ctx
}
