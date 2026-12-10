import { useEffect, useState } from 'react'

const milestones = [
  { year: '2014', detail: 'CEP — Dassa Centre' },
  { year: '2018', detail: 'BEPC — Collège Saint-Michel' },
  { year: '2020', detail: 'CAP — Lycée Technique de Natitingou' },
  { year: '2021', detail: 'BAC F3 — Électrotechnique' },
  { year: '2024', detail: 'Licence ENSGEP & arrivée chez BTC' },
  { year: '2026', detail: 'Supervision de la maintenance électrique chez BTC' },
]

type ChronologicalPreloaderProps = {
  onComplete: () => void
}

export function ChronologicalPreloader({ onComplete }: ChronologicalPreloaderProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const activeMilestone = milestones[activeIndex]

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onComplete()
      return
    }

    const milestoneTimers = milestones.slice(1).map((_, index) =>
      window.setTimeout(() => setActiveIndex(index + 1), (index + 1) * 560),
    )
    const dismissTimer = window.setTimeout(onComplete, 4000)

    return () => {
      milestoneTimers.forEach(window.clearTimeout)
      window.clearTimeout(dismissTimer)
    }
  }, [onComplete])

  return (
    <button
      type="button"
      className="chronological-preloader"
      aria-label="Entrer dans le portfolio de Stanislas Agounfon"
      onClick={onComplete}
    >
      <div className="preloader-top">
        <p>Un parcours à travers l’électromécanique et la maintenance industrielle</p>
        <strong>Stanislas Agounfon<span></span></strong>
      </div>
      <div className="preloader-milestone" aria-hidden="true">
        <span key={activeMilestone.year} className="preloader-year">{activeMilestone.year}</span>
        <span className="preloader-detail">{activeMilestone.detail}</span>
      </div>
      <div className="preloader-bottom">
        <div className="preloader-years" aria-hidden="true">
          {milestones.map((milestone, index) => (
            <span className={index === activeIndex ? 'active' : ''} key={milestone.year}>
              {milestone.year}
            </span>
          ))}
        </div>
        <span className="preloader-cue">Entrer ↗</span>
      </div>
    </button>
  )
}
