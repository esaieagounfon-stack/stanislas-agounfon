import { useCallback, useEffect, useState } from 'react'
import { Header } from './components/Header'
import { CvModal } from './components/CvModal'
import { ChronologicalPreloader } from './components/ChronologicalPreloader'
import {
  ContactSection,
  CvSection,
  EducationSection,
  Experiences,
  Expertise,
  Hero,
  Presentation,
  ToolsSection,
} from './components/Sections'
import PaperPlaneDrawerFooter from './components/ui/paper-plane-drawer-footer'

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [cvModalOpen, setCvModalOpen] = useState(false)
  const [introVisible, setIntroVisible] = useState(true)
  const dismissIntro = useCallback(() => setIntroVisible(false), [])

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>('[data-scroll-reveal]')
    if (!elements.length || !('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { rootMargin: '0px 0px -32px 0px', threshold: 0 })

    elements.forEach((element) => observer.observe(element))
    document.documentElement.classList.add('has-scroll-reveals')

    return () => {
      observer.disconnect()
      document.documentElement.classList.remove('has-scroll-reveals')
    }
  }, [])

  return (
    <div className="app-shell">
      {introVisible && (
        <ChronologicalPreloader onComplete={dismissIntro} />
      )}
      <Header
        mobileMenuOpen={mobileMenuOpen}
        onToggleMenu={() => setMobileMenuOpen((open) => !open)}
        onCloseMenu={() => setMobileMenuOpen(false)}
        onOpenCv={() => setCvModalOpen(true)}
      />
      <main>
        <Hero onOpenCv={() => setCvModalOpen(true)} />
        <Presentation />
        <Expertise />
        <Experiences />
        <EducationSection />
        <ToolsSection />
        <CvSection onOpenCv={() => setCvModalOpen(true)} />
        <ContactSection />
      </main>
      <PaperPlaneDrawerFooter
        brand="Stanislas Agounfon"
        copyright={`© ${new Date().getFullYear()} Manonfi Stanislas AGOUNFON`}
        tagline={'Électromécanicien industriel\nCotonou, Bénin'}
        height="520px"
        drawerHeight="clamp(190px, 28vw, 320px)"
        drawerImage="/images/hero-principal-btc.jpg"
      />
      <CvModal open={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </div>
  )
}
