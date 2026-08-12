import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Section from './ui/Section'
import { HiChevronLeft, HiChevronRight } from 'react-icons/hi2'

const stackPages = [
  {
    title: 'Stack',
    items: [
      {
        name: 'SIEM & Detection',
        icon: '/images/logos/wazuh.png',
        description: 'Triage real-time alerts, analyze log events, monitor active response workflows, and tune rule triggers.',
      },
      {
        name: 'NDR & Network Security',
        icon: '/images/logos/lumu.png',
        description: 'Monitor network traffic for compromises, analyze traffic, inspect PCAPs, and review firewall/VPN logs.',
      },
      {
        name: 'Phishing & Threat Intelligence',
        icon: '/images/logos/watchguard.png',
        description: 'Analyze email headers, investigate suspicious attachments, and run reputation checks on IOCs (IPs, domains, hashes).',
      },
    ],
  },
  {
    title: 'Tools',
    items: [
      { name: 'Next.js', icon: '/images/logos/nextjs.png' },
      { name: 'Suricata', icon: '/images/logos/suricata.png' },
      { name: 'Watchguard', icon: '/images/logos/watchguard.png' },
    ],
  },
]

const StackCard = ({ item }) => (
  <div className="group relative flex items-center gap-3 rounded-xl border border-[#2a2a2a] bg-bg/50 p-3 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.04]">
    <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
      <h3 className="text-[13px] font-semibold leading-tight text-white/90">{item.name}</h3>
      <p className="text-[13px] mt-1 leading-relaxed text-white/50">{item.description}</p>
    </div>
    <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] ring-1 ring-white/10 md:size-12">
      <img src={item.icon} alt="" aria-hidden className="h-[60%] w-[60%] object-contain transition-all duration-300 group-hover:scale-105" loading="lazy" />
    </div>
  </div>
)

const ToolChip = ({ item }) => (
  <div className="group flex flex-col items-center gap-1.5 rounded-xl border border-[#2a2a2a] bg-bg/50 p-2.5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/[0.04] md:p-3">
    <div className="flex size-9 items-center justify-center rounded-lg bg-white/[0.03] ring-1 ring-white/10 md:size-10">
      <img src={item.icon} alt="" aria-hidden className="h-[62%] w-[62%] object-contain transition-all duration-300 group-hover:scale-105" loading="lazy" />
    </div>
    <span className="text-[10px] font-medium leading-tight text-center text-white/60 transition-colors duration-200 group-hover:text-white/85 md:text-[11px]">
      {item.name}
    </span>
  </div>
)

const NavButton = ({ direction, onClick, disabled }) => {
  const Icon = direction === 'left' ? HiChevronLeft : HiChevronRight
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={direction === 'left' ? 'Previous page' : 'Next page'}
      className="flex size-9 items-center justify-center rounded-xl border border-[#2a2a2a] bg-bg/70 text-white/60 backdrop-blur-sm transition-all duration-200 hover:border-white/20 hover:bg-white/[0.04] hover:text-white/90 disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-bg/70 disabled:hover:border-[#2a2a2a] disabled:hover:text-white/60 md:size-10"
    >
      <Icon className="size-5" />
    </button>
  )
}

const TechStack = () => {
  const [page, setPage] = useState(0)
  const total = stackPages.length
  const current = stackPages[page]

  const go = (delta) => setPage((p) => (p + delta + total) % total)

  return (
    <Section id="tech" title="Tech Stack" className="h-full">
      <div className="relative flex h-full min-h-0 flex-col overflow-hidden pb-6">
        <div className="mb-3 mt-0 flex items-center justify-between shrink-0 pt-0">
          <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-white/40">
            {current.title}
          </span>
          <span className="text-[11px] font-medium tabular-nums text-white/30">
            {page + 1} / {total}
          </span>
        </div>

        <div className="relative flex-1 min-h-0 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.22 }}
              className="h-full"
            >
              {current.title === 'Stack' ? (
                <div className="flex h-full flex-col gap-3 overflow-y-auto pr-1">
                  {current.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: i * 0.04 }}
                      className="shrink-0"
                    >
                      <StackCard item={item} />
                    </motion.div>
                  ))}
                </div>
              ) : (
                <div className="grid h-full content-start auto-rows-min grid-cols-4 gap-2 overflow-y-auto pr-1 sm:grid-cols-5 md:grid-cols-6 md:gap-2.5 lg:grid-cols-7">
                  {current.items.map((item, i) => (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.02 }}
                      className="shrink-0"
                    >
                      <ToolChip item={item} />
                    </motion.div>
                  ))}
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-4 flex shrink-0 items-center justify-center gap-3">
          <NavButton direction="left" onClick={() => go(-1)} disabled={total <= 1} />
          <NavButton direction="right" onClick={() => go(1)} disabled={total <= 1} />
        </div>
      </div>
    </Section>
  )
}

export default TechStack
