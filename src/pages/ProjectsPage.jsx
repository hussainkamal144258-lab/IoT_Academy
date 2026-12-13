import { useState } from 'react'
import { ExternalLink, ShieldCheck } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/languageContext.js'
import { projectsData } from '../data/projectsData.js'

const localized = (value, language) => {
  if (typeof value === 'string') return value
  return value?.[language] || value?.en || ''
}

export default function ProjectsPage() {
  const { language, isRTL, ui } = useLanguage()
  const labels = ui.projectsPage
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProjectId, setSelectedProjectId] = useState(projectsData.projects[0]?.id)
  const capstone = projectsData.projects.find((project) => project.lessonId === 20)
  const selectedProject = projectsData.projects.find((project) => project.id === selectedProjectId)
  const visibleProjects = projectsData.projects.filter(
    (project) => activeFilter === 'all' || project.category === activeFilter,
  )

  const chooseFilter = (filterId) => {
    setActiveFilter(filterId)
    const firstVisible = projectsData.projects.find(
      (project) => filterId === 'all' || project.category === filterId,
    )
    if (firstVisible) setSelectedProjectId(firstVisible.id)
  }

  return (
    <section className="section projects-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <header className="page-heading">
          <p className="eyebrow">{labels.projectTitle}</p>
          <h1>{labels.title}</h1>
          <p>{labels.subtitle}</p>
        </header>

        <section className="safety-banner" aria-labelledby="projects-safety-title">
          <div className="safety-banner-heading">
            <ShieldCheck aria-hidden="true" size={30} />
            <div>
              <h2 id="projects-safety-title">{labels.safetyTitle}</h2>
              <p>{labels.safetyLead}</p>
            </div>
          </div>
          <ul>
            {projectsData.safetyRules.map((rule, index) => (
              <li key={`safety-${index}`}>{localized(rule, language)}</li>
            ))}
          </ul>
          <a className="btn btn-primary" href={projectsData.wokwiGuide.url} rel="noreferrer" target="_blank">
            {labels.simulatorLink}
            <ExternalLink aria-hidden="true" size={17} />
          </a>
        </section>

        <section className="projects-section" aria-labelledby="hardware-kit-title">
          <div className="section-heading">
            <h2 id="hardware-kit-title">{labels.hardwareTitle}</h2>
            <p>{labels.hardwareDescription}</p>
          </div>
          <div className="hardware-grid">
            {projectsData.hardwareKit.map((item) => (
              <article className="hardware-card" key={item.id}>
                <h3>{localized(item.name, language)}</h3>
                <p>{localized(item.description, language)}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="wokwi-guide card" aria-labelledby="wokwi-guide-title">
          <div className="section-heading">
            <h2 id="wokwi-guide-title">{labels.wokwiTitle}</h2>
            <h3>{localized(projectsData.wokwiGuide.title, language)}</h3>
            <p>{localized(projectsData.wokwiGuide.description, language)}</p>
          </div>
          <ol className="wokwi-steps">
            {projectsData.wokwiGuide.steps.map((step, index) => (
              <li key={`wokwi-${index}`}>
                <span className="lesson-step-number">{index + 1}</span>
                <p>{localized(step, language)}</p>
              </li>
            ))}
          </ol>
          <a href={projectsData.wokwiGuide.url} rel="noreferrer" target="_blank">
            {labels.simulatorLink} <ExternalLink aria-hidden="true" size={16} />
          </a>
        </section>

        <section className="projects-section" aria-labelledby="project-showcase-title">
          <div className="section-heading">
            <h2 id="project-showcase-title">{labels.projectTitle}</h2>
            <p>{labels.filterLabel}</p>
          </div>
          <div className="filter-pills" role="group" aria-label={labels.filterLabel}>
            {labels.filters.map((filter) => (
              <button
                aria-pressed={activeFilter === filter.id}
                className={`filter-pill${activeFilter === filter.id ? ' active' : ''}`}
                key={filter.id}
                onClick={() => chooseFilter(filter.id)}
                type="button"
              >
                {filter.label}
              </button>
            ))}
          </div>

          {visibleProjects.length > 0 ? (
            <div className="project-grid">
              {visibleProjects.map((project) => (
                <button
                  aria-pressed={selectedProjectId === project.id}
                  className={`project-card${selectedProjectId === project.id ? ' selected' : ''}`}
                  key={project.id}
                  onClick={() => setSelectedProjectId(project.id)}
                  type="button"
                >
                  <span className="project-card-lesson">{labels.lesson} {project.lessonId}</span>
                  <h3>{localized(project.title, language)}</h3>
                  <p>{localized(project.summary, language)}</p>
                </button>
              ))}
            </div>
          ) : (
            <p className="project-empty-state">{labels.noProjects}</p>
          )}

          {selectedProject && visibleProjects.some((project) => project.id === selectedProject.id) && (
            <article className="project-detail card" aria-live="polite">
              <div className="project-detail-heading">
                <div>
                  <p className="eyebrow">{labels.lesson} {selectedProject.lessonId}</p>
                  <h3>{localized(selectedProject.title, language)}</h3>
                </div>
                <Link className="btn btn-outline" to={`/lesson/${selectedProject.lessonId}`}>
                  {labels.openLesson}
                </Link>
              </div>
              <p>{localized(selectedProject.summary, language)}</p>
              <div className="project-detail-grid">
                <div>
                  <h4>{labels.goal}</h4>
                  <p>{localized(selectedProject.goal, language)}</p>
                </div>
                <div>
                  <h4>{labels.components}</h4>
                  <p>{localized(selectedProject.components, language)}</p>
                </div>
                <div>
                  <h4>{labels.hardwareSteps}</h4>
                  <p>{localized(selectedProject.hardwareSteps, language)}</p>
                </div>
                <div>
                  <h4>{labels.simulatorSteps}</h4>
                  <p>{localized(selectedProject.wokwiSteps, language)}</p>
                </div>
              </div>
              <p className="project-expected">
                <strong>{labels.expectedResult}</strong> {localized(selectedProject.expectedResult, language)}
              </p>
            </article>
          )}
        </section>

        {capstone && (
          <section className="capstone-spotlight" aria-labelledby="capstone-title">
            <div className="capstone-heading">
              <p className="eyebrow">{labels.capstoneTitle}</p>
              <h2 id="capstone-title">{labels.capstoneLead}</h2>
              <p>{localized(capstone.summary, language)}</p>
            </div>
            <div className="capstone-detail card">
              <h3>{labels.goal}</h3>
              <p>{localized(capstone.goal, language)}</p>
              <h3>{labels.components}</h3>
              <p>{localized(capstone.components, language)}</p>
              <h3>{labels.hardwareSteps}</h3>
              <p>{localized(capstone.hardwareSteps, language)}</p>
              <h3>{labels.simulatorSteps}</h3>
              <p>{localized(capstone.wokwiSteps, language)}</p>
              <h3>{labels.expectedResult}</h3>
              <p>{localized(capstone.expectedResult, language)}</p>
              <h3>{labels.alternativesTitle}</h3>
              <ul>
                {capstone.alternatives.map((alternative, index) => (
                  <li key={`alternative-${index}`}>{localized(alternative, language)}</li>
                ))}
              </ul>
              <Link className="btn btn-primary" to="/lesson/20">{labels.openLesson}</Link>
            </div>
          </section>
        )}
      </div>
    </section>
  )
}
