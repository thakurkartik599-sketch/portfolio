import { Check, Copy, Download, MapPin } from 'lucide-react'
import { useState } from 'react'
import { chefProfile } from '../data/portfolio'

export function ContactSection() {
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    await navigator.clipboard.writeText(chefProfile.email)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1800)
  }

  return (
    <section
      id="inquire"
      aria-labelledby="inquire-title"
      className="relative overflow-hidden bg-[#100f0d] text-[#efe9de]"
    >
      {/* Act III: The previously empty plate from the hero is now served */}
      <div className="relative h-[40svh] min-h-[260px] w-full overflow-hidden border-t border-[var(--hairline)] bg-[#100f0d] md:h-[62svh] md:min-h-[340px]">
        <img
          src="/blender/plate_served.webp"
          alt="Served salmon sashimi plated on matte Bizen stoneware beside shiso leaf, ikura pearls, and dark tare dish"
          loading="lazy"
          className="h-full w-full object-cover object-[68%_55%]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#100f0d] via-[#100f0d]/55 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#151412] to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#100f0d] via-[#100f0d]/70 to-transparent"
        />

        <div className="absolute inset-0 mx-auto flex max-w-[1280px] flex-col justify-end px-5 pb-7 md:px-10 md:pb-14 lg:px-14">
          <p className="flex items-center gap-3 font-mono text-[12px] tabular-nums text-[#8f877b]">
            <span aria-hidden="true" className="inline-block size-1.5 rounded-full bg-[#c84b31]" />
            <span>05</span>
            <span aria-hidden="true" className="h-px w-8 bg-[rgba(239,233,222,0.18)]" />
            <span>Served</span>
          </p>
          <p className="mt-4 max-w-md font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-normal leading-[1.08] text-[#efe9de]">
            From empty stoneware to the pass
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-[1280px] px-5 pb-14 pt-6 md:px-10 md:pb-28 md:pt-14 lg:px-14">
        <div className="grid gap-12 border-y border-[var(--hairline)] py-10 md:grid-cols-12 md:gap-16 md:py-16">
          <div className="md:col-span-7">
            <h2
              id="inquire-title"
              className="max-w-xl font-serif text-[clamp(2.5rem,6vw,5.25rem)] font-normal leading-[0.98] tracking-[-0.02em] md:leading-[0.94]"
            >
              Available for the next kitchen
            </h2>
            <p className="mt-5 max-w-lg text-[15px] leading-[1.6] text-[#b0a89b] md:mt-7 md:text-[16px] md:leading-[1.65]">
              Open to fine-dining and luxury hotel brigade roles in Australia and internationally.
              For kitchen opportunities, write directly or call.
            </p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap md:mt-9">
              <button
                type="button"
                onClick={copy}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-[#efe9de] px-4 py-3 text-sm font-medium text-[#151412] shadow-[inset_0_1px_0_rgba(255,255,255,0.75)] hover:bg-[#f6f1e8] active:scale-[0.99] sm:w-auto"
              >
                {copied ? <Check size={16} strokeWidth={1.5} /> : <Copy size={16} strokeWidth={1.5} />}
                <span>{copied ? 'Copied' : chefProfile.email}</span>
              </button>
              <a
                href={chefProfile.cvPath}
                download
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--hairline)] bg-[#1b1916]/80 px-4 py-3 text-sm font-medium text-[#efe9de] hover:border-[rgba(239,233,222,0.22)] hover:text-[#efe9de] active:scale-[0.99] sm:w-auto"
              >
                <Download size={16} strokeWidth={1.5} />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>

          <aside className="md:col-span-4 md:col-start-9">
            <dl className="divide-y divide-[var(--hairline)] border-y border-[var(--hairline)] text-sm">
              <div className="py-4">
                <dt className="text-[#8f877b]">Telephone</dt>
                <dd className="mt-2 grid gap-1 font-mono tabular-nums">
                  {chefProfile.phones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s/g, '')}`}
                      className="flex min-h-[38px] items-center text-[#efe9de] hover:text-[#c29b70]"
                    >
                      {phone}
                    </a>
                  ))}
                </dd>
              </div>
              <div className="py-4">
                <dt className="flex items-center gap-2 text-[#8f877b]">
                  <MapPin size={16} strokeWidth={1.5} />
                  <span>Location</span>
                </dt>
                <dd className="mt-2 text-[#efe9de]">{chefProfile.location}</dd>
              </div>
              <div className="py-4">
                <dt className="text-[#8f877b]">Languages</dt>
                <dd className="mt-2 grid gap-1 text-[#efe9de]">
                  {chefProfile.languages.map((item) => (
                    <span key={item.language}>
                      {item.language} <span className="text-[#8f877b]">— {item.level}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <footer className="flex items-center justify-between pt-7 text-sm text-[#8f877b]">
          <span className="flex items-center gap-2 font-serif text-[18px] text-[#efe9de]">
            Kartik Thakur
            <i aria-hidden="true" className="size-1.5 rounded-full bg-[#c84b31]" />
          </span>
          <span className="font-mono text-[12px] tabular-nums">© 2026</span>
        </footer>
      </div>
    </section>
  )
}
