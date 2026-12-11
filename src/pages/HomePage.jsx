import { Link } from 'react-router-dom'
import BilingualTerm from '../components/common/BilingualTerm.jsx'
import ProgressBar from '../components/common/ProgressBar.jsx'
import { useLanguage } from '../context/languageContext.js'
import { useProgress } from '../context/progressContext.js'

const moduleBadgeClasses = [
  'badge-blue',
  'badge-green',
  'badge-amber',
  'badge-blue',
  'badge-green',
]

function HomePage() {
  const { language, ui } = useLanguage()
  const { completedLessons, totalLessons, progressPercent } = useProgress()
  const numberFormat = new Intl.NumberFormat(language)
  const completedCount = numberFormat.format(completedLessons.length)
  const lessonCount = numberFormat.format(totalLessons)

  return (
    <>
      <section className="hero-section">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="badge badge-blue">{ui.home.hero.eyebrow}</span>
            <p className="course-title-tag">{ui.brand.courseTitle}</p>
            <h1>{ui.home.hero.title}</h1>
            <p>{ui.home.hero.subtitle}</p>
            <div className="course-tags">
              <span className="badge badge-blue">{ui.brand.level}</span>
              <span className="badge badge-green">{ui.brand.duration}</span>
              <span className="badge badge-amber">{ui.brand.format}</span>
            </div>
            <div className="hero-actions">
              <Link className="btn btn-primary" to="/lesson/1">
                {ui.home.hero.startLesson}
              </Link>
              <Link className="btn btn-outline" to="/curriculum">
                {ui.home.hero.exploreCurriculum}
              </Link>
            </div>
          </div>

          <div
            className="hero-visual-card"
            role="group"
            aria-label={ui.home.hero.flow.eyebrow}
          >
            <span className="badge badge-green">
              {ui.home.hero.flow.eyebrow}
            </span>
            <h2>{ui.home.hero.flow.title}</h2>
            <p>{ui.home.hero.flow.description}</p>
            <div className="flow-list">
              {ui.home.hero.flow.steps.map((term, index) => (
                <div className="flow-item" key={term.enTerm}>
                  <div className="flow-step">
                    <span>{numberFormat.format(index + 1)}</span>
                    <BilingualTerm {...term} />
                  </div>
                  {index < ui.home.hero.flow.steps.length - 1 && (
                    <span className="flow-arrow" aria-hidden="true">
                      ↓
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="course-highlights">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-amber">
              {ui.home.highlights.eyebrow}
            </span>
            <h2 id="course-highlights">{ui.home.highlights.title}</h2>
            <p>{ui.home.highlights.subtitle}</p>
          </div>
          <div className="card-grid">
            {ui.home.highlights.items.map(({ value, title, description }) => (
              <article className="card highlight-card" key={title}>
                <p className="highlight-number">{value}</p>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section section-tinted"
        aria-labelledby="learning-steps"
      >
        <div className="container">
          <div className="section-header">
            <span className="badge badge-green">
              {ui.home.learning.eyebrow}
            </span>
            <h2 id="learning-steps">{ui.home.learning.title}</h2>
            <p>{ui.home.learning.subtitle}</p>
          </div>
          <div className="card-grid">
            {ui.home.learning.steps.map(({ number, title, description }) => (
              <article className="card step-card" key={number}>
                <span className="step-number">{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="module-preview">
        <div className="container">
          <div className="section-header">
            <span className="badge badge-blue">{ui.home.modules.eyebrow}</span>
            <h2 id="module-preview">{ui.home.modules.title}</h2>
            <p>{ui.home.modules.subtitle}</p>
          </div>
          <div className="module-grid">
            {ui.home.modules.items.map(({ number, title, description }, index) => (
              <Link
                className="card module-card"
                key={number}
                to="/curriculum"
              >
                <span className={`badge ${moduleBadgeClasses[index]}`}>
                  {number}
                </span>
                <h3>{title}</h3>
                <p>{description}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="student-progress">
        <div className="container">
          <div className="progress-banner">
            <div>
              <span className="badge badge-green">
                {ui.home.progress.eyebrow}
              </span>
              <h2 id="student-progress">{ui.home.progress.title}</h2>
              <p>
                <bdi>
                  {completedCount} / {lessonCount}
                </bdi>{' '}
                {ui.home.progress.completed}
              </p>
              <ProgressBar
                percent={progressPercent}
                label={ui.home.progress.progressLabel}
              />
            </div>
            <div className="progress-actions">
              <Link className="btn btn-primary" to="/lesson/1">
                {ui.home.progress.continueLearning}
              </Link>
              <Link className="btn btn-outline" to="/progress">
                {ui.home.progress.viewProgress}
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default HomePage
