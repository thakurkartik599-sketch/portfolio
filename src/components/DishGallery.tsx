import { motion, useReducedMotion } from 'framer-motion'
import { useMemo, useState } from 'react'
import type { DishCategory, DishItem } from '../types/portfolio'
import { CourseLightbox } from './CourseLightbox'

interface DishGalleryProps {
  dishes: DishItem[]
}

const EASE = [0.22, 1, 0.36, 1] as const

const filters: { label: string; value: DishCategory }[] = [
  { label: 'All', value: 'all' },
  { label: 'Raw bar & sushi', value: 'raw-bar' },
  { label: 'Robata & fire', value: 'robata' },
  { label: 'Tempura & izakaya', value: 'izakaya' },
  { label: 'Donabe & mains', value: 'donabe-mains' },
  { label: 'Behind the pass', value: 'pass' },
]

function getAspectClass(aspect: DishItem['aspect']): string {
  switch (aspect) {
    case 'wide':
      return 'aspect-[16/8] sm:aspect-[2/1]'
    case 'landscape':
      return 'aspect-[16/10]'
    case 'portrait':
      return 'aspect-[4/5]'
    case 'square':
    default:
      return 'aspect-[1/1]'
  }
}

function getSpanClass(aspect: DishItem['aspect']): string {
  if (aspect === 'wide') return 'sm:col-span-2 lg:col-span-2'
  return ''
}

export function DishGallery({ dishes }: DishGalleryProps) {
  const [filter, setFilter] = useState<DishCategory>('all')
  const [selected, setSelected] = useState<number | null>(null)
  const reduce = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'all' ? dishes : dishes.filter((d) => d.category === filter)),
    [dishes, filter]
  )

  return (
    <section
      id="dishes"
      aria-labelledby="dishes-title"
      className="relative bg-[#151412] py-24 text-[#efe9de] md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
              <span>02</span>
              <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
              <span>The tasting archive</span>
            </div>
            <h2
              id="dishes-title"
              className="mt-6 font-serif text-[clamp(2.5rem,4.5vw,3.75rem)] font-normal leading-[1.03] tracking-[-0.02em]"
            >
              From the pass
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-[1.6] text-[#b0a89b]">
            Eighteen plates cooked, sliced, and finished on service across sushi bar, robata grill,
            tempura, and banquet lines. Select any plate for notes.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter dishes by station"
          className="mt-12 flex gap-6 overflow-x-auto border-b border-[rgba(239,233,222,0.09)] text-[14px] whitespace-nowrap"
        >
          {filters.map((item) => {
            const active = filter === item.value
            const count =
              item.value === 'all'
                ? dishes.length
                : dishes.filter((d) => d.category === item.value).length
            return (
              <button
                type="button"
                role="tab"
                aria-selected={active}
                key={item.value}
                onClick={() => {
                  setFilter(item.value)
                  setSelected(null)
                }}
                className={`relative pb-4 font-sans ${
                  active ? 'text-[#efe9de]' : 'text-[#8f877b] hover:text-[#b0a89b]'
                }`}
              >
                <span>{item.label}</span>
                <span className="ml-2 font-mono text-[11px] tabular-nums text-[#8f877b]">
                  {String(count).padStart(2, '0')}
                </span>
                {active && (
                  <motion.span
                    layoutId="dish-filter-underline"
                    transition={{ duration: 0.35, ease: EASE }}
                    className="absolute inset-x-0 bottom-0 h-px bg-[#c84b31]"
                  />
                )}
              </button>
            )
          })}
        </div>

        <div className="mt-10 grid grid-flow-dense gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((dish, index) => (
            <motion.button
              type="button"
              key={dish.id}
              layout={!reduce}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.48, ease: EASE, delay: Math.min(index * 0.03, 0.18) }}
              onClick={() => setSelected(index)}
              className={`group flex h-full flex-col text-left ${getSpanClass(dish.aspect)}`}
            >
              <div className="relative w-full overflow-hidden rounded-[8px] border border-[rgba(239,233,222,0.07)] bg-[#1b1916]">
                <img
                  src={dish.image}
                  alt={dish.title}
                  width={dish.width}
                  height={dish.height}
                  loading="lazy"
                  className={`w-full object-cover transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.025] group-hover:brightness-[0.94] ${getAspectClass(
                    dish.aspect
                  )}`}
                />
              </div>

              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-[rgba(239,233,222,0.07)] pt-3">
                <div className="flex min-w-0 items-baseline gap-3">
                  <span className="shrink-0 font-mono text-[12px] tabular-nums text-[#8f877b]">
                    {dish.courseNumber}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-serif text-[22px] font-normal leading-[1.15] text-[#efe9de] transition-colors group-hover:text-[#c29b70]">
                      {dish.title}
                    </h3>
                    <p className="mt-1 text-[13px] text-[#8f877b]">{dish.station}</p>
                  </div>
                </div>
                <span
                  aria-hidden="true"
                  className="shrink-0 font-jp text-[13px] text-[#8f877b]/70"
                >
                  {dish.japaneseLabel}
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {selected !== null && (
        <CourseLightbox
          dishes={visible}
          index={selected}
          onClose={() => setSelected(null)}
          onNavigate={setSelected}
        />
      )}
    </section>
  )
}
