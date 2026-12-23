import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { ArrowDown, Download } from 'lucide-react'
import type { ChefProfile } from '../types/portfolio'

interface HeroSceneProps {
  profile: ChefProfile
}

const EASE = [0.22, 1, 0.36, 1] as const

export function HeroScene({ profile }: HeroSceneProps) {
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion() ?? false
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 72])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.04])

  const facts = [
    { label: 'Experience', value: '3.5+ years' },
    { label: 'Recent kitchen', value: 'ADRIFT Kaya, JW Marriott' },
    { label: 'Base', value: 'Himachal Pradesh' },
  ]

  const rise = (delay: number) =>
    reduce
      ? {}
      : {
          initial: { opacity: 0, y: 12 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.7, ease: EASE, delay },
        }

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#151412] text-[#efe9de]"
    >
      {/* Static crisp background on mobile (zero scroll repaint lag); gentle parallax on desktop */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 md:hidden">
        <img
          src={profile.heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[72%_center]"
        />
      </div>
      <motion.div
        aria-hidden="true"
        style={{ y, scale }}
        className="absolute inset-0 -z-10 hidden origin-center will-change-transform md:block"
      >
        <img
          src={profile.heroImage}
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[70%_center]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#151412]/92 via-[#151412]/74 to-[#151412]/25 md:from-[#151412] md:via-[#151412]/70 md:to-[#151412]/0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[44%] bg-gradient-to-t from-[#151412] via-[#151412]/80 to-transparent md:h-[38%]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-28 bg-gradient-to-b from-[#151412]/85 to-transparent"
      />

      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden font-jp text-[15px] leading-none tracking-[0.3em] text-[rgba(239,233,222,0.34)] md:block lg:right-10"
        style={{ writingMode: 'vertical-rl' }}
      >
        和食と洋食
      </p>

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 items-end px-5 pb-10 pt-24 md:items-center md:px-10 md:pb-8 lg:px-14">
        <div className="w-full max-w-2xl md:-translate-y-[2vh]">
          <motion.p {...rise(0.04)} className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
            <span>Commis I · Japanese &amp; Continental</span>
          </motion.p>

          <motion.h1
            {...rise(0.12)}
            className="mt-5 font-serif text-[clamp(2.75rem,6vw,5.25rem)] font-normal leading-[1.02] tracking-[-0.025em] text-[#efe9de] text-balance md:mt-7"
          >
            {profile.headline}
          </motion.h1>

          <motion.p
            {...rise(0.2)}
            className="mt-5 max-w-lg font-sans text-[15.5px] leading-[1.6] text-[#b0a89b] md:mt-7 md:text-[17px]"
          >
            {profile.subhead}
          </motion.p>

          <motion.div
            {...rise(0.28)}
            className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center md:mt-10"
          >
            <a
              href="#dishes"
              className="inline-flex h-12 w-full items-center justify-center rounded-[8px] bg-[#efe9de] px-5 font-sans text-[15px] font-medium text-[#151412] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] hover:bg-[#f6f1e8] active:scale-[0.99] sm:h-11 sm:w-auto"
            >
              View the dishes
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[8px] border border-[rgba(239,233,222,0.14)] bg-[#1b1916]/85 px-5 font-sans text-[15px] font-medium text-[#efe9de] hover:border-[rgba(239,233,222,0.26)] hover:bg-[#24211d] active:scale-[0.99] sm:h-11 sm:w-auto"
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              <span>Download CV</span>
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1280px] px-5 md:px-10 lg:px-14">
        <div className="flex flex-col gap-3 border-t border-[rgba(239,233,222,0.09)] py-4 sm:flex-row sm:items-center sm:justify-between md:py-5">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-1.5 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-3 sm:justify-start">
                <dt className="font-sans text-[12.5px] text-[#8f877b] md:text-[13px]">{fact.label}</dt>
                <dd className="font-mono text-[12px] tabular-nums text-[#b0a89b] md:text-[12.5px]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#craft-film"
            className="group hidden items-center gap-2 font-sans text-[13px] text-[#8f877b] hover:text-[#efe9de] sm:inline-flex"
          >
            <span>Scroll</span>
            <ArrowDown
              size={16}
              strokeWidth={1.5}
              aria-hidden="true"
              className="transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
            />
          </a>
        </div>
      </div>
    </section>
  )
}
