import React from 'react'
import Section from './ui/Section'
import { HiCommandLine, HiCloud, HiShieldCheck } from 'react-icons/hi2'

const experiences = [
  {
    title: 'IT Support',
    company: 'Grupo Inmark',
    period: '2024',
    description: 'IT support intern, helpdesk operations, device provisioning & technical documentation.',
    icon: HiCommandLine,
    color: 'text-orange-400',
    bg: 'bg-orange-400/5',
    border: 'border-orange-400/10'
  },
  {
    title: 'SOC Analyst',
    company: 'Akuda Ciberseguridad',
    period: '2026 - Present',
    description: 'Hands-on experience in security monitoring, incident detection, and threat analysis.',
    icon: HiShieldCheck,
    color: 'text-blue-400',
    bg: 'bg-blue-400/5',
    border: 'border-blue-400/10'
  },
  {
    title: 'Cyber Intelligence Training',
    company: 'ADDPOL - UNED Málaga',
    period: '2026 - Present',
    description: 'Hands-on experience in security monitoring, incident detection, and threat analysis.',
    icon: HiShieldCheck,
    color: 'text-green-400',
    bg: 'bg-green-400/5',
    border: 'border-green-400/10'
  }
]

const Experience = () => {
  return (
    <Section id="experience" title="Hands-On Experience">
      <div className="grid gap-4 md:grid-cols-3">
        {experiences.map((exp) => (
          <div 
            key={exp.title}
            className={`relative p-5 rounded-xl border ${exp.border} ${exp.bg} backdrop-blur-sm group hover:bg-white/[0.04] transition-all duration-300`}
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`p-2 rounded-lg bg-black/20 ${exp.color} border border-white/5`}>
                <exp.icon className="size-5" />
              </div>
              <span className="text-[10px] font-bold text-white/20 uppercase tracking-widest bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                {exp.period}
              </span>
            </div>
            
            <h3 className="text-sm font-semibold text-white/90 mb-1">{exp.title}</h3>
            <p className="text-[13px] font-medium text-white/40 mb-3">{exp.company}</p>
            <p className="text-[12px] leading-relaxed text-white/60">
              {exp.description}
            </p>
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Experience
