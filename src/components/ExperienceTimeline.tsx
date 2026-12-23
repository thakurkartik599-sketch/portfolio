import type { ReactNode } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import type { EducationItem, ExperienceItem, TrainingItem } from '../types/portfolio'

interface ExperienceTimelineProps {
  experiences: ExperienceItem[]
  training: TrainingItem[]
  education: EducationItem[]
}

const EASE = [0.22, 1, 0.36, 1] as const
const HAIRLINE = 'border-[rgba(239,233,222,0.09)]'

function Reveal({ children, className, as = 'div' }: { children: ReactNode; className?: string; as?: 'div' | 'li' }) {
  const reduce = useReducedMotion()
  const Component = as === 'li' ? motion.li : motion.div
  return (
    <Component
      initial={reduce ? false : { opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: EASE }}
      className={className}
    >
      {children}
    </Component>
  )
}

function SubHeading({ id, children }: { id?: string; children: ReactNode }) {
  return (
    <h3 id={id} className="font-serif text-[clamp(1.75rem,2.6vw,2.25rem)] font-normal leading-[1.1] text-[#efe9de]">
      {children}
    </h3>
  )
}

export function ExperienceTimeline({ experiences, training, education }: ExperienceTimelineProps) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="relative bg-[#151412] py-16 text-[#efe9de] md:py-36">
      <div className="mx-auto max-w-[1280px] px-5 md:px-10 lg:px-14">
        <Reveal className="max-w-2xl">
          <div className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
            <span>04</span>
            <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
            <span>Experience</span>
          </div>
          <h2
            id="experience-title"
            className="mt-6 font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-normal leading-[1.05] tracking-[-0.02em]"
          >
            Kitchens worked
          </h2>
          <p className="mt-6 max-w-lg font-sans text-[16px] leading-[1.65] text-[#b0a89b]">
            Hotel brigades in North India, from foundational training rotations to a Japanese robata and raw bar line.
          </p>
        </Reveal>

        <ol className="relative mt-16 md:mt-20">
          <span
            aria-hidden="true"
            className="absolute bottom-0 left-[5px] top-0 w-px bg-[rgba(239,233,222,0.09)] md:left-[calc(25%+5px)]"
          />
          {experiences.map((item) => (
            <Reveal
              as="li"
              key={item.id}
              className="relative grid gap-3 pb-14 pl-8 last:pb-0 md:grid-cols-4 md:gap-10 md:pl-0"
            >
              <div className="md:pr-6 md:pt-1 md:text-right">
                <p className="font-mono text-[12.5px] tabular-nums text-[#b0a89b]">{item.period}</p>
                <p className="mt-1 font-sans text-[13px] text-[#8f877b]">{item.location}</p>
              </div>

              <span
                aria-hidden="true"
                className={`absolute left-0 top-[0.55rem] size-[11px] rounded-full border md:left-[25%] ${
                  item.highlight
                    ? 'border-[#c84b31] bg-[#c84b31]'
                    : 'border-[rgba(239,233,222,0.28)] bg-[#151412]'
                }`}
              />

              <div className="md:col-span-3 md:pl-10">
                <h4 className="font-serif text-[26px] font-normal leading-[1.15] text-[#efe9de]">
                  {item.restaurant ? `${item.restaurant} — ${item.property}` : item.property}
                </h4>
                <p className="mt-2 font-sans text-[15px] text-[#efe9de]/85">
                  {item.role}
                  <span className="text-[#8f877b]"> · {item.discipline}</span>
                </p>
                <p className="mt-4 max-w-2xl font-sans text-[15.5px] leading-[1.65] text-[#b0a89b]">{item.summary}</p>
                {item.responsibilities.length > 0 && (
                  <ul className={`mt-5 max-w-2xl divide-y border-y ${HAIRLINE} divide-[rgba(239,233,222,0.06)]`}>
                    {item.responsibilities.map((line) => (
                      <li key={line} className="py-2.5 font-sans text-[14.5px] leading-[1.55] text-[#efe9de]/80">
                        {line}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </ol>

        <div id="standards" className="mt-16 grid scroll-mt-24 gap-12 md:mt-32 md:grid-cols-12 md:gap-10">
          <Reveal className="md:col-span-7">
            <SubHeading id="training-title">Foundational kitchen training</SubHeading>

            {/* Clean stacked ledger on mobile (no awkward horizontal table scrolling) */}
            <dl className={`mt-6 divide-y border-y ${HAIRLINE} divide-[rgba(239,233,222,0.08)] md:hidden`}>
              {training.map((row) => (
                <div key={`${row.property}-${row.role}-mob`} className="py-4">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="font-sans text-[15px] font-medium text-[#efe9de]">{row.property}</dt>
                    <dd className="shrink-0 font-mono text-[11.5px] tabular-nums text-[#8f877b]">{row.duration}</dd>
                  </div>
                  <dd className="mt-1 font-sans text-[13.5px] text-[#b0a89b]">{row.role}</dd>
                  <dd className="mt-1.5 font-sans text-[13.5px] leading-[1.55] text-[#8f877b]">{row.focus}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 hidden overflow-x-auto md:block">
              <table aria-labelledby="training-title" className="w-full min-w-[32rem] border-collapse text-left">
                <thead>
                  <tr className={`border-b ${HAIRLINE}`}>
                    <th scope="col" className="pb-3 pr-6 font-sans text-[13px] font-normal text-[#8f877b]">Property</th>
                    <th scope="col" className="pb-3 pr-6 font-sans text-[13px] font-normal text-[#8f877b]">Role</th>
                    <th scope="col" className="pb-3 pr-6 font-sans text-[13px] font-normal text-[#8f877b]">Duration</th>
                    <th scope="col" className="pb-3 font-sans text-[13px] font-normal text-[#8f877b]">Focus</th>
                  </tr>
                </thead>
                <tbody>
                  {training.map((row) => (
                    <tr key={`${row.property}-${row.role}`} className={`border-b ${HAIRLINE} align-top`}>
                      <td className="py-4 pr-6 font-sans text-[15px] text-[#efe9de]">{row.property}</td>
                      <td className="py-4 pr-6 font-sans text-[14.5px] text-[#b0a89b]">{row.role}</td>
                      <td className="whitespace-nowrap py-4 pr-6 font-mono text-[12.5px] tabular-nums text-[#b0a89b]">{row.duration}</td>
                      <td className="py-4 font-sans text-[14.5px] leading-[1.55] text-[#b0a89b]">{row.focus}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="md:col-span-5 lg:col-span-4 lg:col-start-9">
            <SubHeading>Education</SubHeading>
            <dl className={`mt-8 border-t ${HAIRLINE}`}>
              {education.map((row) => (
                <div key={`${row.qualification}-${row.year}`} className={`grid grid-cols-[1fr_auto] gap-x-6 border-b ${HAIRLINE} py-4`}>
                  <dt className="font-sans text-[15px] leading-[1.5] text-[#efe9de]">{row.qualification}</dt>
                  <dd className="row-span-2 font-mono text-[12.5px] tabular-nums text-[#b0a89b]">{row.year}</dd>
                  <dd className="mt-1 font-sans text-[14px] leading-[1.5] text-[#8f877b]">
                    {row.institution}, {row.location}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
