import { useEffect } from 'react'
import type { ReactNode } from 'react'
import Lenis from 'lenis'
import 'lenis/dist/lenis.css'

interface SmoothScrollProps {
  children: ReactNode
}

const easeOutExpo = (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t))

export function SmoothScroll({ children }: SmoothScrollProps) {
  useEffect(() => {
    const reducedMedia = window.matchMedia('(prefers-reduced-motion: reduce)')
    // Use native OS momentum scrolling on touch/mobile viewports — Lenis feels sluggish on phones.
    const touchMedia = window.matchMedia('(pointer: coarse), (max-width: 767px)')
    let lenis: Lenis | null = null
    let frame = 0

    const loop = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(loop)
    }

    const start = () => {
      if (lenis) return
      lenis = new Lenis({
        duration: 1.05,
        easing: easeOutExpo,
        smoothWheel: true,
        anchors: true,
      })
      frame = requestAnimationFrame(loop)
    }

    const stop = () => {
      cancelAnimationFrame(frame)
      frame = 0
      lenis?.destroy()
      lenis = null
    }

    const sync = () => {
      if (reducedMedia.matches || touchMedia.matches) stop()
      else start()
    }

    sync()
    reducedMedia.addEventListener('change', sync)
    touchMedia.addEventListener('change', sync)
    return () => {
      reducedMedia.removeEventListener('change', sync)
      touchMedia.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return <>{children}</>
}
