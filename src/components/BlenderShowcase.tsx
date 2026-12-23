import { useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'

const EASE = [0.22, 1, 0.36, 1] as const
const FRAME_COUNT = 48
const POSTER = '/blender/frames/frame_0001.webp'
const frameSrc = (index: number) => `/blender/frames/frame_${String(index + 1).padStart(4, '0')}.webp`

const CHAPTERS = [
  {
    code: 'I',
    title: 'The poised blade',
    body: 'Single-bevel yanagiba aligned along the grain of chilled salmon saku, balanced lightly for zero tearing.',
    still: '/blender/frames/frame_0001.webp',
  },
  {
    code: 'II',
    title: 'One-pull cut (Hiki-kiri)',
    body: 'Drawn smoothly from heel to tip in a single stroke so each hirazukuri slice separates glossy and intact.',
    still: '/blender/frames/frame_0020.webp',
  },
  {
    code: 'III',
    title: 'Plated for service',
    body: 'Fanned sashimi settled beside fresh shiso, grated wasabi, and ikura pearls — carried straight to the stoneware plate below.',
    still: '/blender/frames/frame_0048.webp',
  },
] as const

/** Draws an image into the canvas with object-fit: cover semantics. */
function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) {
  const iw = img.naturalWidth
  const ih = img.naturalHeight
  if (!iw || !ih || !width || !height) return
  const scale = Math.max(width / iw, height / ih)
  const dw = iw * scale
  const dh = ih * scale
  const dx = (width - dw) * 0.62
  const dy = (height - dh) / 2
  ctx.clearRect(0, 0, width, height)
  ctx.drawImage(img, dx, dy, dw, dh)
}

function SectionHeader() {
  return (
    <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
      <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
      <span>01</span>
      <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
      <span>Knife work</span>
    </div>
  )
}

/** Fast, native swipeable keyframe story designed specifically for phones (zero heavy canvas lag). */
function MobileKnifeWork() {
  const scrollerRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)

  const handleScroll = () => {
    const el = scrollerRef.current
    if (!el) return
    const cardW = el.firstElementChild?.clientWidth ?? el.clientWidth
    const idx = Math.round(el.scrollLeft / Math.max(cardW + 16, 1))
    setActive(Math.min(CHAPTERS.length - 1, Math.max(0, idx)))
  }

  return (
    <section
      id="craft-film"
      aria-labelledby="craft-film-title-mobile"
      className="relative bg-[#151412] py-16 text-[#efe9de]"
    >
      <div className="px-5">
        <SectionHeader />
        <div className="mt-4 flex items-end justify-between gap-4">
          <h2
            id="craft-film-title-mobile"
            className="font-serif text-[clamp(2.25rem,8vw,2.75rem)] font-normal leading-[1.04] tracking-[-0.02em]"
          >
            The one-pull cut
          </h2>
          <span aria-hidden="true" className="shrink-0 font-jp text-[13px] text-[#8f877b]">
            一引き
          </span>
        </div>
      </div>

      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2"
      >
        {CHAPTERS.map((item) => (
          <article key={item.code} className="w-[86vw] shrink-0 snap-center">
            <div className="overflow-hidden rounded-[4px] border border-[rgba(239,233,222,0.08)] bg-[#191714]">
              <img
                src={item.still}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
            <div className="mt-4">
              <p className="font-mono text-[11.5px] text-[#8f877b]">{item.code}</p>
              <h3 className="mt-1 font-serif text-[25px] font-normal leading-[1.12] text-[#efe9de]">
                {item.title}
              </h3>
              <p className="mt-2 font-sans text-[14.5px] leading-[1.6] text-[#b0a89b]">{item.body}</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between px-5">
        <div className="flex items-center gap-2" aria-hidden="true">
          {CHAPTERS.map((item, i) => (
            <span
              key={item.code}
              className={`h-1 rounded-full transition-[width,background-color] duration-300 ${
                active === i ? 'w-6 bg-[#c84b31]' : 'w-1.5 bg-[rgba(239,233,222,0.2)]'
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-[11.5px] text-[#8f877b]">Swipe</span>
      </div>
    </section>
  )
}

function StaticShowcase() {
  return (
    <section id="craft-film" aria-labelledby="craft-film-title" className="relative bg-[#151412] py-20 text-[#efe9de] md:py-32">
      <div className="mx-auto grid max-w-[1280px] gap-12 px-5 md:grid-cols-12 md:px-10 lg:px-14">
        <div className="md:col-span-5">
          <SectionHeader />
          <h2 id="craft-film-title" className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em]">
            The one-pull cut
          </h2>
          <ol className="mt-10 space-y-8">
            {CHAPTERS.map((chapter) => (
              <li key={chapter.code} className="border-t border-[rgba(239,233,222,0.09)] pt-6">
                <p className="font-mono text-[12px] text-[#8f877b]">{chapter.code}</p>
                <h3 className="mt-2 font-serif text-[26px] font-normal leading-[1.15]">{chapter.title}</h3>
                <p className="mt-3 max-w-md font-sans text-[15.5px] leading-[1.65] text-[#b0a89b]">{chapter.body}</p>
              </li>
            ))}
          </ol>
        </div>
        <figure className="md:col-span-7">
          <img
            src={POSTER}
            alt="Yanagiba slicing marbled salmon saku on a hinoki cutting board beside shiso, wasabi, and ikura pearls"
            loading="lazy"
            decoding="async"
            className="aspect-[16/10] w-full rounded-[4px] object-cover md:aspect-auto md:h-full"
          />
        </figure>
      </div>
    </section>
  )
}

function DesktopScrubbedShowcase() {
  const containerRef = useRef<HTMLElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [chapter, setChapter] = useState(0)

  const { scrollYProgress } = useScroll({ target: containerRef, offset: ['start start', 'end end'] })
  const progressBar = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 })

  useMotionValueEvent(scrollYProgress, 'change', (value) => {
    const next = Math.min(CHAPTERS.length - 1, Math.floor(value * CHAPTERS.length))
    setChapter((prev) => (prev === next ? prev : next))
  })

  useEffect(() => {
    const canvas = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return
    const ctx = canvas.getContext('2d', { alpha: true })
    if (!ctx) return

    let disposed = false
    let raf = 0
    let running = false
    let width = 0
    let height = 0
    let current = 0
    let drawnKey = ''

    const frames: (HTMLImageElement | null)[] = new Array(FRAME_COUNT).fill(null)
    const poster = new Image()
    poster.decoding = 'async'

    const nearestLoaded = (index: number) => {
      for (let offset = 0; offset < FRAME_COUNT; offset++) {
        const before = frames[index - offset]
        if (before) return before
        const after = frames[index + offset]
        if (after) return after
      }
      return poster.complete && poster.naturalWidth ? poster : null
    }

    const draw = (force = false) => {
      const index = Math.round(current)
      const img = nearestLoaded(index)
      if (!img) return
      const key = `${index}:${img.src}:${width}x${height}`
      if (!force && key === drawnKey) return
      drawnKey = key
      drawCover(ctx, img, width, height)
    }

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      // Cap DPR at 1.5 for crisp visuals with fast frame swaps
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      canvas.width = Math.round(width * dpr)
      canvas.height = Math.round(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingQuality = 'high'
      draw(true)
    }

    const tick = () => {
      const target = scrollYProgress.get() * (FRAME_COUNT - 1)
      const delta = target - current
      current = Math.abs(delta) < 0.01 ? target : current + delta * 0.14
      draw()
      raf = running ? requestAnimationFrame(tick) : 0
    }

    const startLoop = () => {
      if (running) return
      running = true
      raf = requestAnimationFrame(tick)
    }
    const stopLoop = () => {
      running = false
      cancelAnimationFrame(raf)
      raf = 0
    }

    poster.onload = () => {
      if (!disposed) draw(true)
    }
    poster.src = POSTER

    const order: number[] = []
    for (let step of [FRAME_COUNT, 8, 4, 2, 1]) {
      step = Math.min(step, FRAME_COUNT)
      for (let i = 0; i < FRAME_COUNT; i += step) if (!order.includes(i)) order.push(i)
    }
    let cursor = 0
    const CONCURRENCY = 4
    const loadNext = () => {
      if (disposed || cursor >= order.length) return
      const index = order[cursor++]
      const img = new Image()
      img.decoding = 'async'
      img.onload = () => {
        if (disposed) return
        frames[index] = img
        draw()
        loadNext()
      }
      img.onerror = () => {
        if (!disposed) loadNext()
      }
      img.src = frameSrc(index)
    }
    for (let i = 0; i < CONCURRENCY; i++) loadNext()

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) startLoop()
        else stopLoop()
      },
      { rootMargin: '20% 0px' },
    )
    visibility.observe(container)

    return () => {
      disposed = true
      stopLoop()
      resizeObserver.disconnect()
      visibility.disconnect()
      poster.onload = null
    }
  }, [scrollYProgress])

  return (
    <section
      ref={containerRef}
      id="craft-film"
      aria-labelledby="craft-film-title"
      className="relative h-[230vh] bg-[#151412] text-[#efe9de]"
    >
      <div className="sticky top-0 h-[100svh] overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-[62%_50%]"
          style={{ backgroundImage: `url(${POSTER})` }}
        />
        <canvas ref={canvasRef} aria-hidden="true" className="absolute inset-0 h-full w-full" />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#151412] via-[#151412]/58 to-transparent"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-[#151412] to-transparent" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-[#151412] via-[#151412]/80 to-transparent" />

        <div className="relative mx-auto flex h-full max-w-[1280px] flex-col justify-between px-10 pb-14 pt-28 lg:px-14">
          <div className="max-w-xl">
            <SectionHeader />
            <h2
              id="craft-film-title"
              className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em]"
            >
              The one-pull cut
            </h2>
          </div>

          <div className="relative min-h-[12rem] max-w-md">
            {CHAPTERS.map((item, index) => (
              <motion.div
                key={item.code}
                aria-hidden={chapter !== index}
                initial={false}
                animate={{ opacity: chapter === index ? 1 : 0, y: chapter === index ? 0 : 10 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="pointer-events-none absolute inset-x-0 bottom-0"
              >
                <p className="font-mono text-[12px] text-[#8f877b]">{item.code}</p>
                <h3 className="mt-2 font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal leading-[1.1]">{item.title}</h3>
                <p className="mt-3 font-sans text-[15.5px] leading-[1.65] text-[#b0a89b]">{item.body}</p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 flex items-center gap-5">
            <div className="relative h-px flex-1 bg-[rgba(239,233,222,0.12)]">
              <motion.div
                className="absolute inset-0 origin-left bg-[#c84b31]"
                style={{ scaleX: progressBar }}
              />
            </div>
            <span aria-hidden="true" className="shrink-0 font-jp text-[13px] text-[#8f877b]">
              一引き
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}

export function BlenderShowcase() {
  const reduce = useReducedMotion()
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true,
  )

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = () => setIsDesktop(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  if (reduce) return <StaticShowcase />
  return isDesktop ? <DesktopScrubbedShowcase /> : <MobileKnifeWork />
}
