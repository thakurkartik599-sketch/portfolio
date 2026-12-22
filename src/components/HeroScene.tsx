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
  const y = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : 90])
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.05])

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
          transition: { duration: 0.9, ease: EASE, delay },
        }

  return (
    <section
      ref={ref}
      id="top"
      aria-label="Introduction"
      className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-[#151412] text-[#efe9de]"
    >
      <motion.div
        aria-hidden="true"
        style={{ y, scale }}
        className="absolute inset-0 -z-10 origin-center will-change-transform"
      >
        <img
          src="/blender/hero.webp"
          alt=""
          fetchPriority="high"
          decoding="async"
          className="h-full w-full object-cover object-[70%_center]"
        />
      </motion.div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-r from-[#151412] via-[#151412]/78 to-transparent md:via-[#151412]/70 md:to-[#151412]/0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-[38%] bg-gradient-to-t from-[#151412] via-[#151412]/70 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-32 bg-gradient-to-b from-[#151412]/80 to-transparent"
      />

      <p
        aria-hidden="true"
        className="pointer-events-none absolute right-6 top-24 hidden font-jp text-[15px] leading-none tracking-[0.3em] text-[rgba(239,233,222,0.34)] md:block lg:right-10"
        style={{ writingMode: 'vertical-rl' }}
      >
        和食と洋食
      </p>

      <div className="mx-auto flex w-full max-w-[1280px] flex-1 items-center px-6 pb-8 pt-24 md:px-10 lg:px-14">
        <div className="max-w-2xl -translate-y-[2vh]">
          <motion.p {...rise(0.05)} className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
            Commis I · Japanese &amp; Continental
          </motion.p>

          <motion.h1
            {...rise(0.15)}
            className="mt-7 font-serif text-[clamp(3rem,6vw,5.25rem)] font-normal leading-[1.01] tracking-[-0.025em] text-[#efe9de] text-balance"
          >
            {profile.headline}
          </motion.h1>

          <motion.p {...rise(0.28)} className="mt-7 max-w-lg font-sans text-[17px] leading-[1.6] text-[#b0a89b]">
            {profile.subhead}
          </motion.p>

          <motion.div {...rise(0.4)} className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#dishes"
              className="inline-flex h-11 items-center rounded-[8px] bg-[#efe9de] px-5 font-sans text-[15px] font-medium text-[#151412] shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-[background-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#f6f1e8] active:translate-y-px focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efe9de]"
            >
              View the dishes
            </a>
            <a
              href={profile.cvPath}
              download
              className="inline-flex h-11 items-center gap-2 rounded-[8px] border border-[rgba(239,233,222,0.12)] bg-[#1b1916]/80 px-5 font-sans text-[15px] font-medium text-[#efe9de] transition-[background-color,border-color] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[rgba(239,233,222,0.22)] hover:bg-[#24211d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#efe9de]"
            >
              <Download size={16} strokeWidth={1.5} aria-hidden="true" />
              Download CV
            </a>
          </motion.div>
        </div>
      </div>

      <div className="relative mx-auto w-full max-w-[1280px] px-6 md:px-10 lg:px-14">
        <div className="flex flex-col gap-4 border-t border-[rgba(239,233,222,0.09)] py-5 sm:flex-row sm:items-center sm:justify-between">
          <dl className="grid grid-cols-1 gap-x-10 gap-y-2 sm:grid-cols-3">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline gap-3">
                <dt className="font-sans text-[13px] text-[#8f877b]">{fact.label}</dt>
                <dd className="font-mono text-[12.5px] tabular-nums text-[#b0a89b]">{fact.value}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#craft-film"
            className="group inline-flex items-center gap-2 self-start font-sans text-[13px] text-[#8f877b] transition-colors duration-300 hover:text-[#efe9de] sm:self-auto"
          >
            Scroll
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
