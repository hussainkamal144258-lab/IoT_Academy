import { Link } from 'react-router-dom'
import {
  BookOpen,
  Clock3,
  UsersRound,
  GraduationCap,
  Lightbulb,
  CircuitBoard,
  ShieldCheck,
  Laptop,
} from 'lucide-react'
import { useLanguage } from '../context/languageContext.js'

const factIcons = [GraduationCap, Clock3, BookOpen, Laptop]
const audienceIcons = [UsersRound, Lightbulb, GraduationCap, CircuitBoard]
const methodIcons = [BookOpen, CircuitBoard, ShieldCheck]

export default function OverviewPage() {
  const { language, ui } = useLanguage()
  const { overview } = ui
  const numberFormat = new Intl.NumberFormat(language, {
    minimumIntegerDigits: 2,
  })
  const facts = [
    [overview.facts.level, overview.facts.levelValue],
    [overview.facts.duration, overview.facts.durationValue],
    [overview.facts.lessons, overview.facts.lessonsValue],
    [overview.facts.format, overview.facts.formatValue],
  ]
  const methodHighlights = [
    overview.methodHighlights.structure,
    overview.methodHighlights.practice,
    overview.methodHighlights.safety,
  ]
  const methodDescriptions = [
    overview.methodHighlights.structureDescription,
    overview.methodHighlights.practiceDescription,
    overview.methodHighlights.safetyDescription,
  ]

  return (
    <>
      <section className="hero-section">
        <div className="container">
          <div className="overview-heading">
            <span className="badge badge-blue">{ui.brand.courseTitle}</span>
            <h1>{overview.title}</h1>
            <p>{overview.subtitle}</p>
          </div>
          <div className="section-header">
            <h2>{overview.factsTitle}</h2>
          </div>
          <div className="card-grid overview-facts">
            {facts.map(([label, value], index) => {
              const Icon = factIcons[index]
              return (
                <article className="card overview-fact-card" key={label}>
                  <Icon size={24} aria-hidden="true" />
                  <p>{label}</p>
                  <h3>{value}</h3>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-green">{ui.brand.tag}</span>
            <h2>{overview.audienceTitle}</h2>
          </div>
          <div className="card-grid">
            {overview.audienceCards.map(({ title, description }, index) => {
              const Icon = audienceIcons[index]
              return (
                <article className="card overview-detail-card" key={title}>
                  <Icon size={25} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section section-tinted">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">{overview.methodHighlights.structure}</span>
            <h2>{overview.methodTitle}</h2>
            <p>{overview.methodDescription}</p>
          </div>
          <ol className="method-step-grid">
            {overview.methodSteps.map((step, index) => (
              <li className="method-step" key={step}>
                <span>{numberFormat.format(index + 1)}</span>
                {step}
              </li>
            ))}
          </ol>
          <div className="card-grid overview-method-highlights">
            {methodHighlights.map((title, index) => {
              const Icon = methodIcons[index]
              return (
                <article className="card overview-detail-card" key={title}>
                  <Icon size={25} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{methodDescriptions[index]}</p>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="hybrid-panel">
            <div>
              <span className="badge badge-green">{ui.brand.format}</span>
              <h2>{overview.hybridTitle}</h2>
              <p>{overview.hybridDescription}</p>
              <p className="safety-callout">
                <ShieldCheck size={20} aria-hidden="true" />
                <span>{overview.safetyNote}</span>
              </p>
            </div>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/curriculum">
                {overview.exploreCurriculum}
              </Link>
              <Link className="btn btn-outline" to="/lesson/1">
                {overview.startLesson}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
