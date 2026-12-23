import { motion, useReducedMotion } from 'framer-motion'
import type { SkillGroup } from '../types/portfolio'

interface CraftLedgerProps {
  skillGroups: SkillGroup[]
}

const EASE = [0.22, 1, 0.36, 1] as const

export function CraftLedger({ skillGroups }: CraftLedgerProps) {
  const reduce = useReducedMotion()

  return (
    <section id="craft" aria-labelledby="craft-title" className="relative bg-[#151412] py-16 text-[#efe9de] md:py-36">
      <div className="mx-auto grid max-w-[1280px] gap-10 px-5 md:grid-cols-12 md:gap-10 md:px-10 lg:px-14">
        <div className="md:col-span-5 lg:col-span-4">
          <div className="relative md:sticky md:top-28">
            <span
              aria-hidden="true"
              className="pointer-events-none absolute -left-1 -top-6 hidden select-none font-jp text-[clamp(7rem,14vw,11rem)] leading-none text-[#efe9de]/[0.04] md:-left-2 md:-top-10 md:block"
            >
              職人
            </span>
            <div className="relative">
              <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
                <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
                <span>03</span>
                <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
                <span>Craft</span>
              </div>
              <h2
                id="craft-title"
                className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em]"
              >
                Dual-kitchen discipline
              </h2>
              <p className="mt-6 max-w-sm font-sans text-[16px] leading-[1.65] text-[#b0a89b]">
                Trained across a Japanese raw bar and robata line and a classical continental brigade. The same habits
                carry over: exact mise en place, measured temperatures, and a clean station through service.
              </p>
            </div>
          </div>
        </div>

        <ol className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          {skillGroups.map((group, index) => (
            <motion.li
              key={group.id}
              initial={reduce ? false : { opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : index * 0.04 }}
              className="group relative grid gap-3 border-t border-[rgba(239,233,222,0.09)] py-7 last:border-b sm:grid-cols-[4rem_1fr] sm:gap-6 md:py-9"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 -top-px h-px origin-left scale-x-0 bg-[rgba(239,233,222,0.32)] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 motion-reduce:transition-none"
              />
              <span className="pt-1.5 font-mono text-[12px] tabular-nums text-[#8f877b]">{group.code || String(index + 1).padStart(2, '0')}</span>
              <div>
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
                  <h3 className="font-serif text-[28px] font-normal leading-[1.15] text-[#efe9de]">{group.title}</h3>
                  <span lang="ja" className="font-jp text-[14px] text-[#8f877b]">
                    {group.japaneseLabel}
                  </span>
                </div>
                <p className="mt-3 max-w-xl font-sans text-[15.5px] leading-[1.65] text-[#b0a89b]">{group.summary}</p>
                <ul className="mt-5 grid gap-x-8 gap-y-2 font-sans text-[14.5px] leading-[1.5] text-[#efe9de]/85 sm:grid-cols-2">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="mt-[0.7em] h-px w-3 shrink-0 bg-[#c29b70]/60" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
