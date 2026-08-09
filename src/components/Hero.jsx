import { useState } from 'react'
import Section from './ui/Section'
import GlowButton from './ui/GlowButton'
import Button from './ui/Button'
import SocialLinks from './SocialLinks'
import Contact from './ui/Contact'
import DapButton from './ui/DapButton'

const Hero = () => {
  const [isContactOpen, setIsContactOpen] = useState(false)

  return (
    <Section id="home" title=": )" hideTitle={true}>
      <Contact 
        isOpen={isContactOpen} 
        onClose={() => setIsContactOpen(false)} 
        email="johnclyde.montana@gmail.com" 
      />
      
      <div className="md:px-8">
        <div className="flex flex-col items-start text-left">
          <div className="space-y-1">
            <img src="/avatars/john-avatar.png" alt="Avatar" className="mb-2 mt-6 h-18 w-18 rounded-2xl shadow-2xl" />
            <div className="text-4xl font-semibold text-white">John Montaña</div>
            <div className="text-sm text-white/60">
              SOC Analyst @{" "}
              <a
                href="https://akuda.es"
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 text-white/80 underline-offset-4 transition-colors duration-200 hover:text-white"
              >
                <span className="relative inline-flex items-baseline">
                  <span className="transition-colors duration-200 group-hover:text-white">Akuda Ciberseguridad</span>
                </span>
                <span aria-hidden="true" className="translate-y-px text-white/60 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white">
                  ↗
                </span>
              </a>
            </div>
          </div>
        </div>

        <div className="my-8 space-y-3 text-left">

          <div className="flex flex-wrap justify-between items-center gap-3 mt-4">
            <div className="flex flex-wrap justify-start items-center gap-3">
              <GlowButton onClick={() => setIsContactOpen(true)}>Get in touch</GlowButton>
              <Button href="/JohnClydeMontaña-SOCAnalyst-en.pdf" target="_blank">View CV</Button>
            </div>
            {/* #region debug-point 5:layout-metrics */}
            <div
              ref={(el) => {
                if (el && !window.__dapLayoutReported) {
                  window.__dapLayoutReported = true;
                  const rect = el.getBoundingClientRect();
                  const parentRect = el.parentElement?.getBoundingClientRect?.();
                  const parentStyle = window.getComputedStyle(el.parentElement);
                  try {
                    fetch('http://127.0.0.1:7777/event', {
                      method: 'POST',
                      body: JSON.stringify({
                        sessionId: 'dap-button-broken',
                        runId: 'pre-fix',
                        hypothesisId: '5',
                        location: 'Hero.jsx:actions-row',
                        msg: '[DEBUG] Layout metrics',
                        data: {
                          width: typeof window !== 'undefined' ? window.innerWidth : null,
                          height: typeof window !== 'undefined' ? window.innerHeight : null,
                          dapRect: { x: rect.x, y: rect.y, w: rect.width, h: rect.height, r: rect.right, b: rect.bottom },
                          parentRect: parentRect ? { x: parentRect.x, y: parentRect.y, w: parentRect.width, h: parentRect.height, r: parentRect.right, b: parentRect.bottom } : null,
                          parentJustify: parentStyle?.justifyContent,
                          parentDisplay: parentStyle?.display,
                          zIndex: window.getComputedStyle(el).zIndex,
                          parentZ: parentStyle?.zIndex,
                        },
                        ts: Date.now(),
                      }),
                    }).catch(() => {});
                  } catch {}
                }
              }}
              className="inline-flex"
            >
              <DapButton />
            </div>
            {/* #endregion */}
          </div>
        </div>

        <hr className="border-[#212121]" />
        <div className="flex justify-center">
          <SocialLinks />
        </div>
        <hr className="my-6 border-[#212121]" />

        <p className="max-w-2xl text-start text-sm leading-relaxed text-white/80">
          I’m a Junior SOC Analyst at Akuda Ciberseguridad and an eJPT-certified professional
          focused on defensive operations, alert monitoring, and incident response across SIEM, NDR, and EDR environments.          
          <br /><br />
          I manage tools like Wazuh, Lumu, and WatchGuard—tuning rulesets, deploying agents, and analyzing incoming threats. 
          y leveraging AI to streamline my workflow and alert pipelines, I deliver clear, actionable analysis to ensure resilient enterprise defenses.
        </p>
      </div>
    </Section>
  )
}

export default Hero
