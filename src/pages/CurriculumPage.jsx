import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BookOpen,
  CheckCircle2,
  Cpu,
  House,
  Lightbulb,
  Search,
  ShieldCheck,
  Wifi,
} from 'lucide-react'
import ProgressBar from '../components/common/ProgressBar.jsx'
import { useLanguage } from '../context/languageContext.js'
import { useProgress } from '../context/progressContext.js'
import { MODULES_META } from '../data/curriculumMeta.js'

const moduleIcons = {
  Lightbulb,
  Cpu,
  Wifi,
  House,
  ShieldCheck,
}

function localized(value, language) {
  if (typeof value === 'string') return value
  return value?.[language] || value?.en || ''
}

function searchableText(lesson, language) {
  return [
    localized(lesson.title, language),
    localized(lesson.summary, language),
    localized(lesson.projectTitle, language),
    ...lesson.topics.map((topic) => localized(topic, language)),
  ]
    .join(' ')
    .normalize('NFKC')
    .toLocaleLowerCase(language)
}

export default function CurriculumPage() {
  const { language, ui } = useLanguage()
  const { completedLessons, progressPercent, totalLessons } = useProgress()
  const [query, setQuery] = useState('')
  const [activeModule, setActiveModule] = useState(null)
  const { curriculum } = ui
  const numberFormat = new Intl.NumberFormat(language)
  const normalizedQuery = query.trim().normalize('NFKC').toLocaleLowerCase(language)

  const visibleModules = useMemo(
    () =>
      MODULES_META.map((module) => ({
        ...module,
        visibleLessons: module.lessons.filter((lesson) => {
          const matchesModule = activeModule === null || module.id === activeModule
          const matchesQuery =
            !normalizedQuery ||
            searchableText(lesson, language).includes(normalizedQuery)
          return matchesModule && matchesQuery
        }),
      })).filter((module) => module.visibleLessons.length > 0),
    [activeModule, language, normalizedQuery],
  )

  const hasResults = visibleModules.length > 0

  function clearFilters() {
    setQuery('')
    setActiveModule(null)
  }

  return (
    <div className="curriculum-page">
      <section className="hero-section curriculum-hero">
        <div className="container">
          <div className="overview-heading">
            <span className="badge badge-blue">
              {numberFormat.format(totalLessons)} {curriculum.courseLessonCount}
            </span>
            <h1>{curriculum.title}</h1>
            <p>{curriculum.subtitle}</p>
          </div>
          <div className="curriculum-progress-card card">
            <div className="curriculum-progress-heading">
              <strong>{curriculum.courseProgress}</strong>
              <span>{numberFormat.format(progressPercent)}%</span>
            </div>
            <ProgressBar percent={progressPercent} />
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="filter-bar">
            <label className="search-input-wrap">
              <span className="visually-hidden">{curriculum.searchLabel}</span>
              <Search size={20} aria-hidden="true" />
              <input
                type="search"
                value={query}
                placeholder={curriculum.searchPlaceholder}
                aria-label={curriculum.searchLabel}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>

            <div className="filter-pills" role="group" aria-label={curriculum.title}>
              {curriculum.moduleFilters.map((label, index) => {
                const moduleId = index === 0 ? null : index
                const isActive = activeModule === moduleId
                return (
                  <button
                    className={`filter-pill${isActive ? ' active' : ''}`}
                    key={label}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveModule(moduleId)}
                  >
                    {label}
                  </button>
                )
              })}
            </div>
          </div>

          {hasResults ? (
            <div className="module-list">
              {visibleModules.map((module) => {
                const Icon = moduleIcons[module.iconName] || BookOpen
                const moduleTitle = localized(module.title, language)
                return (
                  <section
                    className="curriculum-module"
                    key={module.id}
                    aria-labelledby={`module-${module.id}-title`}
                  >
                    <div className="module-banner">
                      <div className="module-banner-icon">
                        <Icon size={27} aria-hidden="true" />
                      </div>
                      <div className="module-banner-copy">
                        <p>
                          {curriculum.moduleFilters[module.id]} ·{' '}
                          {numberFormat.format(module.visibleLessons.length)}{' '}
                          {module.visibleLessons.length === 1
                            ? curriculum.lessonCountOne
                            : curriculum.lessonCount}
                        </p>
                        <h2 id={`module-${module.id}-title`}>{moduleTitle}</h2>
                        <span>{localized(module.description, language)}</span>
                      </div>
                    </div>

                    <div className="lesson-list">
                      {module.visibleLessons.map((lesson) => {
                        const completed = completedLessons.some(
                          (completedId) => Number(completedId) === lesson.id,
                        )
                        const lessonNumber = numberFormat.format(lesson.id)
                        const title = localized(lesson.title, language)
                        return (
                          <article
                            className={`card lesson-card${completed ? ' completed' : ''}`}
                            key={lesson.id}
                          >
                            <div className="lesson-card-heading">
                              <span className="lesson-number">
                                {lessonNumber}
                              </span>
                              <div className="lesson-title-wrap">
                                <div className="lesson-status-row">
                                  <span
                                    className={`badge ${completed ? 'badge-green' : 'badge-blue'}`}
                                  >
                                    {completed ? (
                                      <>
                                        <CheckCircle2
                                          size={14}
                                          aria-hidden="true"
                                        />
                                        {curriculum.completed}
                                      </>
                                    ) : (
                                      curriculum.notStarted
                                    )}
                                  </span>
                                  {lesson.hasWokwi && (
                                    <span className="badge badge-amber">
                                      {curriculum.wokwiReady}
                                    </span>
                                  )}
                                </div>
                                <h3>{title}</h3>
                              </div>
                            </div>

                            <p className="lesson-summary">
                              {localized(lesson.summary, language)}
                            </p>

                            <div className="topic-chips" aria-label={title}>
                              {lesson.topics.map((topic) => (
                                <span className="topic-chip" key={topic.en}>
                                  {localized(topic, language)}
                                </span>
                              ))}
                            </div>

                            <div className="lesson-project-row">
                              <span className="badge badge-green">
                                {curriculum.miniProject}
                              </span>
                              <span className="lesson-project-title">
                                {localized(lesson.projectTitle, language)}
                              </span>
                              <Link
                                className="btn btn-primary lesson-open-btn"
                                to={`/lesson/${lesson.id}`}
                                aria-label={`${curriculum.openLesson} ${lessonNumber}: ${title}`}
                              >
                                {completed
                                  ? curriculum.reviewLesson
                                  : curriculum.startLesson}
                              </Link>
                            </div>
                          </article>
                        )
                      })}
                    </div>
                  </section>
                )
              })}
            </div>
          ) : (
            <div className="card curriculum-empty-state" role="status">
              <Search size={32} aria-hidden="true" />
              <h2>{curriculum.noResultsTitle}</h2>
              <p>{curriculum.noResults}</p>
              <button
                className="btn btn-outline"
                type="button"
                onClick={clearFilters}
              >
                {curriculum.resetFilters}
              </button>
            </div>
          )}

          {(query || activeModule !== null) && hasResults && (
            <button
              className="btn btn-outline clear-filters-btn"
              type="button"
              onClick={clearFilters}
            >
              {curriculum.clearFilters}
            </button>
          )}
        </div>
      </section>
    </div>
  )
}
