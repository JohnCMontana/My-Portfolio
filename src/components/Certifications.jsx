import Section from './ui/Section'

const certifications = [
    {
    title: 'Cyber Intelligence',
    subtitle: 'Digital Investigation & OSINT',
    issuer: 'ADDPOL - UNED Málaga',
    year: '2026 - Present',
    image: '/images/certs/uned-logo.png',
  },
  {
    title: 'eJPTv2',
    subtitle: 'Junior Penetration Tester',
    issuer: 'INE Security',
    year: '2026',
    url: 'https://certs.ine.com/510db8a4-5732-49c8-8925-1f397003e1a0#acc.SPRwInQj',
    image: '/images/certs/ejpt-logo.svg',
  },
  {
    title: 'Software Development',
    subtitle: 'Higher Diploma',
    issuer: 'Davante MEDAC (Madrid)',
    year: '2024 - 2026',
    image: '/images/certs/medac-logo.png',
  }
]

const CertArtwork = ({ src }) => (
  <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-white/[0.03] ring-1 ring-white/10">
    <img src={src} alt="" aria-hidden className="h-[72%] w-[72%] object-contain" />
  </div>
)

const CertCard = ({ cert }) => {
  return (
    <div className="group relative flex items-stretch gap-5 rounded-xl border border-[#2a2a2a] bg-bg/50 backdrop-blur-sm p-4 hover:bg-white/[0.04] transition-all duration-300">
      <div className="h-20 w-20 shrink-0 md:h-24 md:w-24">
        <CertArtwork src={cert.image} />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between self-stretch">
        <div className="min-w-0 space-y-1">
          <h3 className="text-sm font-semibold leading-snug text-white/90 break-words">
            {cert.title}
          </h3>
          {cert.subtitle && (
            <p className="text-[13px] font-light text-white/90 break-words">
              {cert.subtitle}
            </p>
          )}
          <p className="text-[11px] font-medium text-white/40">{cert.issuer}</p>
          <p className="text-[11px] font-medium text-white/40">{cert.year}</p>
        </div>

        {cert.url && (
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
        )}
      </div>
    </div>
  )
}

const Certifications = () => {
  return (
    <Section id="certs" title="Certifications & Training" className="h-full flex flex-col">
      <div className="flex flex-1 min-h-0 flex-col gap-4 overflow-y-auto pr-1">
        {certifications.map((cert) => (
          <div key={cert.title} className="shrink-0">
            <CertCard cert={cert} />
          </div>
        ))}
      </div>
    </Section>
  )
}

export default Certifications
