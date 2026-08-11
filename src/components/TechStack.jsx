import React from 'react'
import { motion } from 'framer-motion'
import Section from './ui/Section'

const tools = [
  {
    name: 'SIEM',
    icon: '/images/logos/wazuh.png',
    description: 'Security Information and Event Management System.',
  },
  {
    name: 'NDR',
    icon: '/images/logos/lumu.png',
    description: 'Firewall and Security Solution.',
  },
  {
    name: 'EDR',
    icon: '/images/logos/watchguard.png',
    description: 'Endpoint Response and Solution.',
  },
  {
    name: 'Tools',
    icon: '/images/logos/kalilinux.png',
    description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.',
  },
]

const TechStack = () => (
  <Section id="tech" title="Tech Stack">
    <div className="flex flex-col gap-3">
      {tools.map((tool, index) => (
        <motion.div
          key={tool.name}
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: index * 0.05 }}
          className="group"
        >
          <div className="relative flex items-center gap-3 rounded-xl border border-[#2a2a2a] bg-bg/50 p-3 backdrop-blur-sm transition-all duration-300 hover:bg-white/[0.04]">
            <div className="flex min-w-0 flex-1 flex-col justify-center gap-0.5">
              <h3 className="text-[13px] font-semibold leading-tight text-white/90">{tool.name}</h3>
              <p className="text-[11px] leading-relaxed text-white/50">
                {tool.description}
              </p>
            </div>

            <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-white/[0.03] ring-1 ring-white/10 md:size-12">
              <img
                src={tool.icon}
                alt={tool.name}
                className="h-[60%] w-[60%] object-contain transition-all duration-300 group-hover:scale-105"
                loading="lazy"
              />
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </Section>
)

export default TechStack
