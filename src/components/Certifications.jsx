import { useState } from 'react'
import Section from './ui/Section'
import {
  HiShieldCheck,
  HiMagnifyingGlass,
  HiPhoto
} from 'react-icons/hi2'

const certifications = [
  {
    title: 'eJPTv2 (Junior Penetration Tester)',
    issuer: 'INE Security',
    year: '2026',
    url: '#',
    image: '/images/certs/ejpt.png',
    placeholder: {
      icon: HiMagnifyingGlass,
      accent: '#ec4899',
      accentSoft: 'rgba(236, 72, 153, 0.14)',
      accentRing: 'rgba(236, 72, 153, 0.28)',
      label: 'eJPT',
      sub: 'INE Security',
    },
  },
  {
    title: 'SOC Analyst L1',
    issuer: 'TryHackMe',
    year: '2025',
    url: '#',
    image: '/images/certs/soc-analyst-l1.png',
    placeholder: {
      icon: HiShieldCheck,
      accent: '#f43f5e',
      accentSoft: 'rgba(244, 63, 94, 0.14)',
      accentRing: 'rgba(244, 63, 94, 0.28)',
      label: 'SOC L1',
      sub: 'TryHackMe',
    },
  },
]

const CertImage = ({ src, placeholder }) => {
  const [errored, setErrored] = useState(false)
  const Icon = placeholder.icon

  if (errored) {
    return (
      <div
        className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl ring-1"
        style={{
          background: `linear-gradient(160deg, ${placeholder.accentSoft} 0%, rgba(255,255,255,0.015) 55%, rgba(255,255,255,0.02) 100%)`,
          boxShadow: `inset 0 0 0 1px ${placeholder.accentRing}`,
        }}
      >
        <div className="relative z-10 flex flex-col items-center gap-1 px-2 text-center">
          <div
            className="flex size-7 items-center justify-center rounded-lg md:size-8"
            style={{
              background: placeholder.accentSoft,
              boxShadow: `inset 0 0 0 1px ${placeholder.accentRing}`,
              color: placeholder.accent,
            }}
          >
            <Icon className="size-4 md:size-[18px]" />
          </div>

          <span
            className="text-[11px] font-bold tracking-tight md:text-xs"
            style={{ color: placeholder.accent, fontFamily: "'JetBrains Mono', monospace" }}
          >
            {placeholder.label}
          </span>

          <span className="text-[8px] font-medium uppercase tracking-[0.16em] text-white/40 md:text-[9px]">
            {placeholder.sub}
          </span>

          <div className="mt-0.5 flex items-center gap-1 text-[7px] font-medium uppercase tracking-wider text-white/30 md:text-[8px]">
            <HiPhoto className="size-2.5 opacity-70" />
            <span>Add your image</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white/[0.03] ring-1 ring-white/10">
      <img
        src={src}
        alt=""
        aria-hidden
        onError={() => setErrored(true)}
        className="h-[72%] w-[72%] object-contain transition-all duration-300"
      />
    </div>
  )
}

const CertCard = ({ cert, i }) => {
  return (
    <div className="group relative flex items-stretch gap-3 rounded-xl border border-[#2a2a2a] bg-bg/50 backdrop-blur-sm p-4 hover:bg-white/[0.04] transition-all duration-300">
      <div className="h-20 w-20 shrink-0 md:h-24 md:w-24">
        <CertImage src={cert.image} placeholder={cert.placeholder} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
        <div className="min-w-0 space-y-1">
          <h3 className="truncate text-sm font-semibold text-white/90">
            {cert.title}
          </h3>
          <p className="text-[11px] font-medium text-white/40">{cert.issuer}</p>
          <p className="text-[11px] font-medium text-white/40">{cert.year}</p>
        </div>

        <div className="mt-2 flex justify-end">
          <a
            href={cert.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[11px] font-medium text-white/50 transition-colors duration-200 hover:text-white/80"
          >
            <span>View certification</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
              ↗
            </span>
          </a>
        </div>
      </div>
    </div>
  )
}

const Certifications = () => {
  return (
    <Section id="certs" title="Certifications & Training">
      <div className="flex flex-col gap-4">
        {certifications.map((cert, i) => (
          <CertCard key={cert.title} cert={cert} i={i} />
        ))}
      </div>
    </Section>
  )
}

export default Certifications
