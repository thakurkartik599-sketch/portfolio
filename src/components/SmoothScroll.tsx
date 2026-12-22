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
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null
    let frame = 0

    const loop = (time: number) => {
      lenis?.raf(time)
      frame = requestAnimationFrame(loop)
    }

    const start = () => {
      if (lenis) return
      lenis = new Lenis({
        duration: 1.15,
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
      if (media.matches) stop()
      else start()
    }

    sync()
    media.addEventListener('change', sync)

    return () => {
      media.removeEventListener('change', sync)
      stop()
    }
  }, [])

  return <>{children}</>
}
