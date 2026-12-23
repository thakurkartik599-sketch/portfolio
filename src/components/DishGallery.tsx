import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'framer-motion'
import { ArrowUpRight, LayoutGrid, List } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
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

const FEATURE_IDS = ['otoro-uni-donburi', 'omakase-nigiri-quartet', 'miso-black-cod']
const RIBBON_IDS = [
  'grand-hinoki-board',
  'omakase-sashimi-flight',
  'duck-teriyaki-soba',
  'aburi-toro-uramaki',
  'unagi-dragon-roll',
  'hamachi-yuzu-crudo',
]

function HorizontalPassRibbon({
  items,
  onSelect,
}: {
  items: DishItem[]
  onSelect: (dish: DishItem) => void
}) {
  const trackRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start end', 'end start'],
  })
  const x = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['2%', '-18%'])

  if (items.length === 0) return null

  return (
    <div ref={trackRef} className="relative overflow-hidden border-y border-[rgba(239,233,222,0.08)] bg-[#11100e] py-12 md:py-20">
      <div className="mx-auto mb-6 flex max-w-[1280px] items-baseline justify-between px-5 md:mb-8 md:px-10 lg:px-14">
        <p className="flex items-center gap-3 font-mono text-[12px] text-[#8f877b]">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
          <span>Across the cold bar &amp; pass</span>
        </p>
        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] text-[#8f877b] md:hidden">Swipe</span>
          <span aria-hidden="true" className="font-jp text-[13px] text-[#8f877b]/70">
            板前
          </span>
        </div>
      </div>

      {/* Native silky thumb-swipe carousel on phones */}
      <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-1 md:hidden">
        {items.map((dish) => (
          <button
            type="button"
            key={dish.id}
            onClick={() => onSelect(dish)}
            className="group w-[80vw] shrink-0 snap-start text-left"
          >
            <div className="overflow-hidden rounded-[4px] bg-[#191714]">
              <img
                src={dish.image}
                alt={dish.title}
                width={dish.width}
                height={dish.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-3">
              <div className="flex min-w-0 items-baseline gap-2">
                <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#8f877b]">
                  {dish.courseNumber}
                </span>
                <span className="truncate font-serif text-[20px] font-normal text-[#efe9de]">
                  {dish.title}
                </span>
              </div>
              <span className="shrink-0 font-jp text-[12px] text-[#8f877b]/65">
                {dish.japaneseLabel}
              </span>
            </div>
          </button>
        ))}
      </div>

      {/* Scroll-linked horizontal filmstrip on desktop */}
      <motion.div
        style={{ x }}
        className="hidden w-max gap-7 px-14 will-change-transform md:flex"
      >
        {items.map((dish) => (
          <button
            type="button"
            key={dish.id}
            onClick={() => onSelect(dish)}
            className="group relative w-[44vw] shrink-0 text-left lg:w-[34vw]"
          >
            <div className="relative overflow-hidden rounded-[2px] bg-[#191714]">
              <img
                src={dish.image}
                alt={dish.title}
                width={dish.width}
                height={dish.height}
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:brightness-[0.92]"
              />
            </div>
            <div className="mt-3 flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-2.5">
                <span className="font-mono text-[11px] tabular-nums text-[#8f877b]">
                  {dish.courseNumber}
                </span>
                <span className="font-serif text-[20px] font-normal text-[#efe9de] transition-colors group-hover:text-[#c29b70]">
                  {dish.title}
                </span>
              </div>
              <span className="font-jp text-[12px] text-[#8f877b]/60">{dish.japaneseLabel}</span>
            </div>
          </button>
        ))}
      </motion.div>
    </div>
  )
}

function EditorialSpread({
  dish,
  index,
  onSelect,
}: {
  dish: DishItem
  index: number
  onSelect: (dish: DishItem) => void
}) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-16, 16])
  const reversed = index % 2 === 1

  return (
    <motion.article
      ref={ref}
      initial={reduce ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.5, ease: EASE }}
      className="grid items-center gap-6 border-t border-[rgba(239,233,222,0.09)] py-10 md:grid-cols-12 md:gap-12 md:py-24"
    >
      <div
        className={`relative md:col-span-7 ${
          reversed ? 'md:order-2 md:col-start-6' : 'md:order-1'
        }`}
      >
        <button
          type="button"
          onClick={() => onSelect(dish)}
          className="group relative block w-full overflow-hidden rounded-[4px] bg-[#191714] text-left md:rounded-[2px]"
        >
          {/* Static crisp image on mobile (no parallax repaint jitter) */}
          <img
            src={dish.image}
            alt={dish.title}
            width={dish.width}
            height={dish.height}
            loading="lazy"
            decoding="async"
            className={`w-full object-cover md:hidden ${
              dish.aspect === 'wide' ? 'aspect-[16/10]' : 'aspect-[4/4]'
            }`}
          />
          <motion.img
            style={{ y: imgY, scale: reduce ? 1 : 1.04 }}
            src={dish.image}
            alt={dish.title}
            width={dish.width}
            height={dish.height}
            loading="lazy"
            decoding="async"
            className={`hidden w-full object-cover will-change-transform transition-[filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:brightness-[0.93] md:block ${
              dish.aspect === 'wide' ? 'aspect-[16/9]' : 'aspect-[4/4]'
            }`}
          />
        </button>
      </div>

      <div
        className={`flex flex-col md:col-span-4 ${
          reversed ? 'md:order-1 md:col-start-1' : 'md:order-2 md:col-start-9'
        }`}
      >
        <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
          <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
          <span>Signature {String(index + 1).padStart(2, '0')}</span>
          <span aria-hidden="true" className="h-px w-6 bg-[rgba(239,233,222,0.18)]" />
          <span className="font-jp text-[13px] text-[#b0a89b]">{dish.japaneseLabel}</span>
        </div>

        <h3 className="mt-4 font-serif text-[clamp(2rem,3.6vw,3.25rem)] font-normal leading-[1.04] tracking-[-0.02em] text-[#efe9de] md:mt-5">
          {dish.title}
        </h3>
        <p className="mt-1.5 text-[13.5px] text-[#8f877b] md:mt-2 md:text-[14px]">
          {dish.station}
          {dish.kitchen ? ` · ${dish.kitchen}` : ''}
        </p>

        <p className="mt-4 text-[15px] leading-[1.65] text-[#b0a89b] md:mt-6 md:text-[15.5px] md:leading-[1.68]">
          {dish.description}
        </p>

        <p className="mt-4 border-l border-[#c84b31]/70 pl-4 text-[13.5px] leading-[1.6] text-[#efe9de]/85 md:mt-5">
          {dish.technique}
        </p>

        <p className="mt-5 text-[13px] leading-[1.6] text-[#8f877b] md:mt-6">
          {dish.keyElements.slice(0, 5).join(' · ')}
        </p>

        <button
          type="button"
          onClick={() => onSelect(dish)}
          className="group mt-6 inline-flex min-h-[44px] w-fit items-center gap-2 border-b border-[rgba(239,233,222,0.22)] pb-1 text-[14px] text-[#efe9de] hover:border-[#c84b31] hover:text-[#c29b70] md:mt-8"
        >
          <span>Inspect plate</span>
          <ArrowUpRight
            size={15}
            strokeWidth={1.5}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
          />
        </button>
      </div>
    </motion.article>
  )
}

function MenuIndexView({
  dishes,
  onSelect,
}: {
  dishes: DishItem[]
  onSelect: (index: number) => void
}) {
  const [hoveredId, setHoveredId] = useState<string>(dishes[0]?.id ?? '')
  const activeDish = dishes.find((d) => d.id === hoveredId) ?? dishes[0]

  return (
    <div className="mt-8 grid gap-10 lg:mt-10 lg:grid-cols-12 lg:gap-12">
      <div className="divide-y divide-[rgba(239,233,222,0.08)] border-y border-[rgba(239,233,222,0.08)] lg:col-span-7">
        {dishes.map((dish, idx) => {
          const active = activeDish?.id === dish.id
          return (
            <button
              type="button"
              key={dish.id}
              onMouseEnter={() => setHoveredId(dish.id)}
              onFocus={() => setHoveredId(dish.id)}
              onClick={() => onSelect(idx)}
              className="group flex w-full items-center justify-between gap-4 py-3.5 text-left transition-colors hover:bg-[#1a1815]/60 active:bg-[#1e1b18] md:px-2 lg:items-baseline lg:py-4"
            >
              <div className="flex min-w-0 items-baseline gap-3.5">
                <span
                  className={`shrink-0 font-mono text-[11.5px] tabular-nums ${
                    active ? 'text-[#c84b31]' : 'text-[#8f877b]'
                  }`}
                >
                  {dish.courseNumber}
                </span>
                <div className="min-w-0">
                  <span
                    className={`block font-serif text-[clamp(1.3rem,2vw,1.7rem)] font-normal leading-[1.15] transition-colors ${
                      active ? 'text-[#efe9de]' : 'text-[#efe9de]/85 lg:text-[#b0a89b]'
                    }`}
                  >
                    {dish.title}
                  </span>
                  <span className="mt-0.5 block text-[12.5px] text-[#8f877b]">{dish.station}</span>
                </div>
              </div>

              {/* Compact crisp thumbnail on mobile & tablet so Menu index feels rich & complete */}
              <img
                src={dish.image}
                alt=""
                loading="lazy"
                decoding="async"
                className="size-14 shrink-0 rounded-[4px] bg-[#191714] object-cover lg:hidden"
              />

              <span
                aria-hidden="true"
                className="hidden shrink-0 font-jp text-[13px] text-[#8f877b]/65 lg:inline"
              >
                {dish.japaneseLabel}
              </span>
            </button>
          )
        })}
      </div>

      <div className="hidden lg:col-span-5 lg:block">
        <div className="sticky top-24">
          <AnimatePresence mode="wait">
            {activeDish && (
              <motion.figure
                key={activeDish.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.25, ease: EASE }}
              >
                <div className="overflow-hidden rounded-[2px] bg-[#191714]">
                  <img
                    src={activeDish.image}
                    alt={activeDish.title}
                    width={activeDish.width}
                    height={activeDish.height}
                    className="aspect-[4/4] w-full object-cover"
                  />
                </div>
                <figcaption className="mt-4 border-t border-[rgba(239,233,222,0.08)] pt-3">
                  <div className="flex items-baseline justify-between gap-4">
                    <span className="font-serif text-[22px] text-[#efe9de]">
                      {activeDish.title}
                    </span>
                    <span className="font-jp text-[13px] text-[#8f877b]">
                      {activeDish.japaneseLabel}
                    </span>
                  </div>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#b0a89b]">
                    {activeDish.description}
                  </p>
                </figcaption>
              </motion.figure>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  )
}

function getAspectClass(aspect: DishItem['aspect']): string {
  switch (aspect) {
    case 'wide':
      return 'aspect-[16/10] sm:aspect-[16/8]'
    case 'landscape':
      return 'aspect-[16/10]'
    case 'portrait':
      return 'aspect-[4/5]'
    case 'square':
    default:
      return 'aspect-[1/1]'
  }
}

export function DishGallery({ dishes }: DishGalleryProps) {
  const [filter, setFilter] = useState<DishCategory>('all')
  const [view, setView] = useState<'plates' | 'index'>('plates')
  const [selectedDishId, setSelectedDishId] = useState<string | null>(null)
  const reduce = useReducedMotion()

  const featured = useMemo(
    () => FEATURE_IDS.map((id) => dishes.find((d) => d.id === id)).filter(Boolean) as DishItem[],
    [dishes]
  )
  const ribbon = useMemo(
    () => RIBBON_IDS.map((id) => dishes.find((d) => d.id === id)).filter(Boolean) as DishItem[],
    [dishes]
  )

  const visible = useMemo(
    () => (filter === 'all' ? dishes : dishes.filter((d) => d.category === filter)),
    [dishes, filter]
  )

  const archiveDishes = useMemo(() => {
    if (filter !== 'all' || view === 'index') return visible
    const spreadSet = new Set(FEATURE_IDS)
    return visible.filter((d) => !spreadSet.has(d.id))
  }, [filter, view, visible])

  const lightboxList = useMemo(() => {
    if (!selectedDishId) return []
    const inVisible = visible.some((d) => d.id === selectedDishId)
    return inVisible ? visible : dishes
  }, [dishes, selectedDishId, visible])

  const selectedIndex = selectedDishId
    ? lightboxList.findIndex((d) => d.id === selectedDishId)
    : -1

  return (
    <section
      id="dishes"
      aria-labelledby="dishes-title"
      className="relative bg-[#151412] py-16 text-[#efe9de] md:py-36"
    >
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between md:gap-6">
          <div className="max-w-xl">
            <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
              <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
              <span>02</span>
              <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
              <span>The tasting archive</span>
            </div>
            <h2
              id="dishes-title"
              className="mt-4 font-serif text-[clamp(2.5rem,5vw,4.5rem)] font-normal leading-[1.0] tracking-[-0.025em] md:mt-6"
            >
              From the pass
            </h2>
          </div>

          <p className="max-w-sm text-[15px] leading-[1.6] text-[#b0a89b] md:leading-[1.65]">
            Twenty-four plates sliced, torched, fried, and finished during service across cold bar,
            robata, tempura, and banquet lines.
          </p>
        </div>

        <div className="mt-8 md:mt-14">
          {featured.map((dish, idx) => (
            <EditorialSpread
              key={dish.id}
              dish={dish}
              index={idx}
              onSelect={(d) => setSelectedDishId(d.id)}
            />
          ))}
        </div>
      </div>

      <div className="my-4 md:my-10">
        <HorizontalPassRibbon items={ribbon} onSelect={(d) => setSelectedDishId(d.id)} />
      </div>

      <div className="mx-auto mt-14 max-w-[1280px] px-5 md:mt-28 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 border-b border-[rgba(239,233,222,0.09)] md:flex-row md:items-end md:justify-between md:gap-6">
          <div
            role="tablist"
            aria-label="Filter dishes by station"
            className="no-scrollbar flex gap-5 overflow-x-auto text-[14px] whitespace-nowrap md:gap-6"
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
                  onClick={() => setFilter(item.value)}
                  className={`relative min-h-[44px] pb-3.5 pt-1 font-sans ${
                    active ? 'text-[#efe9de]' : 'text-[#8f877b] hover:text-[#b0a89b]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="ml-1.5 font-mono text-[11px] tabular-nums text-[#8f877b]">
                    {String(count).padStart(2, '0')}
                  </span>
                  {active && (
                    <motion.span
                      layoutId="dish-filter-underline"
                      transition={{ duration: 0.3, ease: EASE }}
                      className="absolute inset-x-0 bottom-0 h-px bg-[#c84b31]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div
            role="group"
            aria-label="Gallery view mode"
            className="flex shrink-0 items-center gap-1 pb-3 text-[13px]"
          >
            <button
              type="button"
              onClick={() => setView('plates')}
              aria-pressed={view === 'plates'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] px-3 py-2 ${
                view === 'plates'
                  ? 'bg-[#24211d] text-[#efe9de]'
                  : 'text-[#8f877b] hover:text-[#b0a89b]'
              }`}
            >
              <LayoutGrid size={15} strokeWidth={1.5} />
              <span>Plates</span>
            </button>
            <button
              type="button"
              onClick={() => setView('index')}
              aria-pressed={view === 'index'}
              className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-[6px] px-3 py-2 ${
                view === 'index'
                  ? 'bg-[#24211d] text-[#efe9de]'
                  : 'text-[#8f877b] hover:text-[#b0a89b]'
              }`}
            >
              <List size={15} strokeWidth={1.5} />
              <span>Menu index</span>
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {view === 'index' ? (
            <motion.div
              key="index-view"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
            >
              <MenuIndexView
                dishes={archiveDishes}
                onSelect={(idx) => setSelectedDishId(archiveDishes[idx].id)}
              />
            </motion.div>
          ) : (
            <motion.div
              key={`plates-view-${filter}`}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2, ease: EASE }}
              className="mt-8 grid grid-flow-dense gap-x-7 gap-y-10 sm:grid-cols-2 md:mt-12 md:gap-y-14 lg:grid-cols-3"
            >
              {archiveDishes.map((dish, index) => (
                <button
                  type="button"
                  key={dish.id}
                  onClick={() => setSelectedDishId(dish.id)}
                  className={`group flex h-full flex-col text-left ${
                    dish.aspect === 'wide' ? 'sm:col-span-2 lg:col-span-2' : ''
                  } ${index % 3 === 1 ? 'lg:mt-8' : ''}`}
                >
                  <div className="relative w-full overflow-hidden rounded-[4px] bg-[#191714] md:rounded-[2px]">
                    <img
                      src={dish.image}
                      alt={dish.title}
                      width={dish.width}
                      height={dish.height}
                      loading="lazy"
                      decoding="async"
                      className={`w-full object-cover transition-[transform,filter] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] group-hover:brightness-[0.92] ${getAspectClass(
                        dish.aspect
                      )}`}
                    />
                  </div>

                  <div className="mt-3 flex items-baseline justify-between gap-4 border-t border-[rgba(239,233,222,0.08)] pt-2.5 md:mt-3.5 md:pt-3">
                    <div className="flex min-w-0 items-baseline gap-2.5 md:gap-3">
                      <span className="shrink-0 font-mono text-[11px] tabular-nums text-[#8f877b]">
                        {dish.courseNumber}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif text-[21px] font-normal leading-[1.15] text-[#efe9de] transition-colors group-hover:text-[#c29b70] md:text-[22px]">
                          {dish.title}
                        </h3>
                        <p className="mt-0.5 text-[13px] text-[#8f877b] md:mt-1">{dish.station}</p>
                      </div>
                    </div>
                    <span
                      aria-hidden="true"
                      className="shrink-0 font-jp text-[12px] text-[#8f877b]/65"
                    >
                      {dish.japaneseLabel}
                    </span>
                  </div>
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {selectedIndex >= 0 && (
        <CourseLightbox
          dishes={lightboxList}
          index={selectedIndex}
          onClose={() => setSelectedDishId(null)}
          onNavigate={(idx) => setSelectedDishId(lightboxList[idx].id)}
        />
      )}
    </section>
  )
}
