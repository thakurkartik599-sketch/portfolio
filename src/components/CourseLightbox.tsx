import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { useEffect } from 'react'
import type { DishItem } from '../types/portfolio'

interface CourseLightboxProps {
  dishes: DishItem[]
  index: number
  onClose: () => void
  onNavigate: (index: number) => void
}

export function CourseLightbox({ dishes, index, onClose, onNavigate }: CourseLightboxProps) {
  const dish = dishes[index]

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
    'flex size-10 items-center justify-center rounded-[8px] border border-[rgba(239,233,222,0.12)] bg-[#1b1916]/80 text-[#b0a89b] hover:border-[rgba(239,233,222,0.28)] hover:text-[#efe9de]'

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={dish.title}
      onClick={onClose}
      className="fixed inset-0 z-50 overflow-y-auto bg-[#100f0d]/[0.96] px-5 py-6 text-[#efe9de] backdrop-blur-md md:px-10"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="mx-auto grid min-h-full max-w-6xl items-center gap-10 py-6 lg:grid-cols-[minmax(0,1.45fr)_minmax(19rem,0.75fr)]"
      >
        <div className="relative overflow-hidden rounded-[10px] border border-[rgba(239,233,222,0.08)] bg-[#151412]">
          <img
            src={dish.image}
            alt={dish.title}
            width={dish.width}
            height={dish.height}
            className="max-h-[74vh] w-full object-contain"
          />
        </div>

        <article className="flex flex-col">
          <div className="flex items-center justify-between gap-4">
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

          <h2 className="mt-6 font-serif text-[clamp(2.25rem,3.5vw,3rem)] font-normal leading-[1.06] tracking-[-0.02em]">
            {dish.title}
          </h2>
          <p className="mt-2 text-[14px] text-[#b0a89b]">
            {dish.station}
            {dish.kitchen ? ` · ${dish.kitchen}` : ''}
          </p>

          <p className="mt-7 text-[15px] leading-[1.68] text-[#b0a89b]">{dish.description}</p>

          <div className="mt-6 border-l border-[#c84b31]/70 pl-4">
            <p className="font-mono text-[11px] text-[#8f877b]">Technique note</p>
            <p className="mt-1.5 text-[14px] leading-[1.6] text-[#efe9de]/90">{dish.technique}</p>
          </div>

          <div className="mt-7 border-y border-[rgba(239,233,222,0.09)] py-4">
            <p className="font-mono text-[11px] text-[#8f877b]">Key elements</p>
            <p className="mt-2 text-[14px] leading-[1.7] text-[#b0a89b]">
              {dish.keyElements.join(' · ')}
            </p>
          </div>

          <div className="mt-7 flex items-center justify-between gap-4">
            <div className="flex gap-2.5">
              <button
                type="button"
                onClick={() => onNavigate((index - 1 + dishes.length) % dishes.length)}
                className={iconBtn}
                aria-label="Previous dish"
              >
                <ChevronLeft size={18} strokeWidth={1.5} />
              </button>
              <button
                type="button"
                onClick={() => onNavigate((index + 1) % dishes.length)}
                className={iconBtn}
                aria-label="Next dish"
              >
                <ChevronRight size={18} strokeWidth={1.5} />
              </button>
            </div>
            <span className="font-mono text-[12px] tabular-nums text-[#8f877b]">
              {String(index + 1).padStart(2, '0')} / {String(dishes.length).padStart(2, '0')}
            </span>
          </div>
        </article>
      </div>
    </div>
  )
}
