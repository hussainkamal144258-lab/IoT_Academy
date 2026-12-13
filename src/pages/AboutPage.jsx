import { Link } from 'react-router-dom'
import {
  BookOpen,
  CircuitBoard,
  Database,
  ShieldCheck,
  UsersRound,
} from 'lucide-react'
import { useLanguage } from '../context/languageContext.js'

export default function AboutPage() {
  const { isRTL, ui } = useLanguage()
  const text = ui.aboutPage
  const sections = [
    { title: text.audienceTitle, description: text.audienceDescription, Icon: UsersRound },
    { title: text.teachingTitle, description: text.teachingDescription, Icon: BookOpen },
    { title: text.methodTitle, description: text.methodDescription, Icon: CircuitBoard },
  ]

  return (
    <section className="section about-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <header className="overview-heading about-heading">
          <span className="badge badge-blue">{ui.brand.courseTitle}</span>
          <h1>{text.title}</h1>
          <p>{text.intro}</p>
        </header>

        <div className="card-grid about-card-grid">
          {sections.map(({ title, description, Icon }) => (
            <article className="card overview-detail-card about-card" key={title}>
              <Icon aria-hidden="true" size={27} />
              <h2>{title}</h2>
              <p>{description}</p>
            </article>
          ))}
        </div>

        <section className="card about-safety-card" aria-labelledby="about-safety-title">
          <ShieldCheck aria-hidden="true" size={30} />
          <div>
            <h2 id="about-safety-title">{text.safetyTitle}</h2>
            <p>{text.safetyDescription}</p>
          </div>
        </section>

        <section className="card about-privacy-card" aria-labelledby="about-privacy-title">
          <Database aria-hidden="true" size={27} />
          <div>
            <h2 id="about-privacy-title">{text.privacyTitle}</h2>
            <p>{text.privacyDescription}</p>
            <p>{text.privacyDetail}</p>
          </div>
        </section>

        <Link className="btn btn-primary about-home-link" to="/">
          {text.home}
        </Link>
      </div>
    </section>
  )
}
