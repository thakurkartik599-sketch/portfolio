import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import type { DishItem } from '../types/portfolio'

interface CourseLightboxProps {
  dishes: DishItem[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function CourseLightbox({ dishes, index, onClose, onNavigate }: CourseLightboxProps) {
  const dish = dishes[index]
  const touchStartX = useRef<number | null>(null)

  const prev = () => onNavigate((index - 1 + dishes.length) % dishes.length)
  const next = () => onNavigate((index + 1) % dishes.length)

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onNavigate((index - 1 + dishes.length) % dishes.length)
      if (e.key === 'ArrowRight') onNavigate((index + 1) % dishes.length)
    }
    document.addEventListener('keydown', onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = previousOverflow
    }
  }, [dishes.length, index, onClose, onNavigate])

  const iconBtn =
    'flex size-11 items-center justify-center rounded-[8px] border border-[rgba(239,233,222,0.14)] bg-[#1b1916]/90 text-[#efe9de] hover:border-[rgba(239,233,222,0.3)] active:scale-[0.97]'

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dish.title}
      onClick={onClose}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0]?.clientX ?? null
      }}
      onTouchEnd={(e) => {
        if (touchStartX.current === null) return
        const dx = (e.changedTouches[0]?.clientX ?? touchStartX.current) - touchStartX.current
        touchStartX.current = null
        if (Math.abs(dx) > 52) {
          if (dx < 0) next()
          else prev()
        }
      }}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#100f0d] text-[#efe9de] md:bg-[#100f0d]/[0.97] md:backdrop-blur-md"
    >
      {/* Clean pinned top bar on mobile so Close is always under your thumb */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="sticky top-0 z-10 flex items-center justify-between border-b border-[rgba(239,233,222,0.08)] bg-[#100f0d]/95 px-5 py-3 backdrop-blur-md lg:hidden"
      >
        <span className="flex items-center gap-2.5 font-mono text-[12px] tabular-nums text-[#8f877b]">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
          <span>Course {dish.courseNumber}</span>
          <span className="font-jp text-[13px] text-[#b0a89b]">{dish.japaneseLabel}</span>
        </span>
        <button type="button" onClick={onClose} aria-label="Close course" className={iconBtn}>
          <X size={18} strokeWidth={1.5} />
        </button>
      </div>

      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto grid min-h-[calc(100svh-4rem)] max-w-6xl items-start gap-6 px-5 pb-10 pt-4 lg:min-h-full lg:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.75fr)] lg:items-center lg:gap-10 lg:px-10 lg:py-10"
      >
        <div className="relative overflow-hidden rounded-[6px] border border-[rgba(239,233,222,0.08)] bg-[#151412]">
          <img
            src={dish.image}
            alt={dish.title}
            width={dish.width}
            height={dish.height}
            className="max-h-[52svh] w-full object-contain lg:max-h-[74vh]"
          />
        </div>

        <article className="flex flex-col">
          <div className="hidden items-center justify-between gap-4 lg:flex">
            <p className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
              <span>Course {dish.courseNumber}</span>
              <span aria-hidden="true" className="h-px w-6 bg-[rgba(239,233,222,0.18)]" />
              <span className="font-jp text-[13px] text-[#b0a89b]">{dish.japaneseLabel}</span>
            </p>
            <button type="button" onClick={onClose} aria-label="Close course" className={iconBtn}>
              <X size={18} strokeWidth={1.5} />
            </button>
          </div>

          <h2 className="font-serif text-[clamp(2rem,6vw,3rem)] font-normal leading-[1.06] tracking-[-0.02em] lg:mt-6">
            {dish.title}
          </h2>
          <p className="mt-2 text-[14px] text-[#b0a89b]">
            {dish.station}
            {dish.kitchen ? ` · ${dish.kitchen}` : ''}
          </p>

          <p className="mt-5 text-[15px] leading-[1.65] text-[#b0a89b] lg:mt-7">{dish.description}</p>

          <div className="mt-5 border-l border-[#c84b31]/70 pl-4 lg:mt-6">
            <p className="font-mono text-[11px] text-[#8f877b]">Technique note</p>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-[#efe9de]/90">{dish.technique}</p>
          </div>

          <div className="mt-6 border-y border-[rgba(239,233,222,0.09)] py-4 lg:mt-7">
            <p className="font-mono text-[11px] text-[#8f877b]">Key elements</p>
            <p className="mt-2 text-[14px] leading-[1.65] text-[#b0a89b]">
              {dish.keyElements.join(' · ')}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between gap-4 lg:mt-7">
            <div className="flex gap-2.5">
              <button type="button" onClick={prev} className={iconBtn} aria-label="Previous dish">
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button type="button" onClick={next} className={iconBtn} aria-label="Next dish">
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
            <span className="font-mono text-[12px] tabular-nums text-[#8f877b]">
              <span className="mr-2 lg:hidden">Swipe or</span>
              {String(index + 1).padStart(2, '0')} / {String(dishes.length).padStart(2, '0')}
            </span>
          </div>
        </article>
      </div>
    </div>,
    document.body
  )
}
