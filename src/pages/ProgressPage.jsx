import { useRef, useState } from 'react'
import {
  Award,
  CheckCircle2,
  Circle,
  Download,
  LockKeyhole,
  RotateCcw,
  Star,
  Trophy,
  Upload,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import ProgressBar from '../components/common/ProgressBar.jsx'
import CertificateCard from '../components/common/CertificateCard.jsx'
import NotesManager from '../components/common/NotesManager.jsx'
import { useLanguage } from '../context/languageContext.js'
import { useProgress } from '../context/progressContext.js'
import { MODULES_META } from '../data/curriculumMeta.js'

const badgeIcons = [Star, Award, Trophy, CheckCircle2, Trophy]

function percentage(language, value) {
  return new Intl.NumberFormat(language, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(value / 100)
}

export default function ProgressPage() {
  const { language, isRTL, ui } = useLanguage()
  const {
    completedCount,
    totalLessons,
    progressPercent,
    quizzesCompletedCount,
    averageQuizScore,
    earnedBadges,
    completedLessons,
    quizScores,
    completedProjects,
    projectChecklist,
    completionDate,
    customNotes,
    studentName,
    importProgressBackup,
    isLessonCompleted,
    toggleLessonComplete,
    resetAllProgress,
  } = useProgress()
  const [confirmReset, setConfirmReset] = useState(false)
  const [showCertificatePreview, setShowCertificatePreview] = useState(false)
  const [backupStatus, setBackupStatus] = useState(null)
  const importFileRef = useRef(null)
  const text = ui.progressPage
  const numberFormat = new Intl.NumberFormat(language)
  const courseCompleted = completedCount === totalLessons

  const summaryCards = [
    {
      label: text.lessonsCompleted,
      value: `${numberFormat.format(completedCount)} / ${numberFormat.format(totalLessons)}`,
      icon: CheckCircle2,
    },
    {
      label: text.quizzesTaken,
      value: `${numberFormat.format(quizzesCompletedCount)} / ${numberFormat.format(totalLessons)}`,
      icon: Award,
    },
    {
      label: text.averageScore,
      value: percentage(language, averageQuizScore),
      icon: Star,
    },
  ]

  function exportProgress() {
    try {
      const backup = {
        app: 'IOT_Academy',
        schemaVersion: 1,
        exportedAt: new Date().toISOString(),
        progress: {
          completedLessons,
          quizScores,
          completedProjects,
          projectChecklist,
          completionDate,
        },
        customNotes,
        studentName,
      }
      const blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' })
      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url
      link.download = 'iot-academy-progress.json'
      document.body.append(link)
      link.click()
      link.remove()
      window.setTimeout(() => URL.revokeObjectURL(url), 1000)
      setBackupStatus({ type: 'success', message: text.backup.exportSuccess })
    } catch (error) {
      console.error('Unable to export IOT_Academy progress.', error)
      setBackupStatus({ type: 'error', message: text.backup.exportError })
    }
  }

  async function importProgress(event) {
    const input = event.currentTarget
    const [file] = input.files || []
    if (!file) return

    try {
      const backup = JSON.parse(await file.text())
      importProgressBackup(backup)
      setBackupStatus({ type: 'success', message: text.backup.importSuccess })
    } catch (error) {
      console.error('Unable to import IOT_Academy progress.', error)
      setBackupStatus({ type: 'error', message: text.backup.importError })
    } finally {
      input.value = ''
    }
  }

  return (
    <section className="section" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container progress-dashboard">
        <header className="section-header">
          <p className="eyebrow">{ui.home.progress.eyebrow}</p>
          <h1>{text.title}</h1>
        </header>

        <div className="progress-summary-grid">
          {summaryCards.map(({ label, value, icon: Icon }) => (
            <article className="card progress-summary-card" key={label}>
              <span className="progress-summary-icon"><Icon aria-hidden="true" size={21} /></span>
              <p>{label}</p>
              <strong><bdi>{value}</bdi></strong>
            </article>
          ))}
          <article className="card progress-summary-card progress-completion-card">
            <p>{text.courseCompletion}</p>
            <strong><bdi>{percentage(language, progressPercent)}</bdi></strong>
            <ProgressBar percent={progressPercent} label={ui.progress.courseProgress} />
          </article>
        </div>

        <section className="certificate-course-section" aria-labelledby="certificate-section-title">
          <div className="certificate-course-heading">
            <p className="eyebrow">{text.certificate.sectionEyebrow}</p>
            <h2 id="certificate-section-title">{text.certificate.sectionTitle}</h2>
          </div>
          {courseCompleted ? (
            <div className="certificate-congratulations" role="status">
              <h3>{text.certificate.courseCompleted}</h3>
              <p>{text.certificate.congratulations}</p>
            </div>
          ) : (
            <div className="certificate-locked card">
              <div>
                <p>{text.certificate.lockedMessage}</p>
                <strong>
                  <bdi>{numberFormat.format(completedCount)} / {numberFormat.format(totalLessons)}</bdi>
                  {' '}
                  {text.certificate.lessonsCompleted}
                </strong>
              </div>
              <button
                className="btn btn-outline"
                onClick={() => setShowCertificatePreview(!showCertificatePreview)}
                type="button"
                aria-expanded={showCertificatePreview}
              >
                {showCertificatePreview ? text.certificate.hidePreview : text.certificate.previewButton}
              </button>
            </div>
          )}
          {(courseCompleted || showCertificatePreview) && (
            <>
              {courseCompleted && (
                <div className="certificate-confetti" aria-hidden="true">
                  {Array.from({ length: 28 }, (_, index) => (
                    <span
                      key={index}
                      style={{
                        left: `${(index * 37) % 100}%`,
                        animationDelay: `${(index % 8) * 0.11}s`,
                        backgroundColor: ['#2563eb', '#14a987', '#f0b429', '#c069da'][index % 4],
                      }}
                    />
                  ))}
                </div>
              )}
              <CertificateCard />
            </>
          )}
        </section>

        <NotesManager />

        <section className="progress-section" aria-labelledby="badge-section-title">
          <div className="section-header">
            <h2 id="badge-section-title">{text.badgesTitle}</h2>
          </div>
          <div className="badge-grid">
            {text.badges.map((badge, index) => {
              const earned = earnedBadges.includes(badge.id)
              const Icon = earned ? badgeIcons[index] : LockKeyhole
              return (
                <article className={`badge-card${earned ? ' earned' : ' locked'}`} key={badge.id}>
                  <span className="badge-card-icon"><Icon aria-hidden="true" size={25} /></span>
                  <div>
                    <p className="badge-card-status">{earned ? text.earned : text.upcoming}</p>
                    <h3>{badge.title}</h3>
                    <p>{badge.description}</p>
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <section className="progress-section" aria-labelledby="lesson-tracker-title">
          <div className="section-header">
            <h2 id="lesson-tracker-title">{text.trackerTitle}</h2>
          </div>
          <div className="progress-module-list">
            {MODULES_META.map((module) => (
              <section className="progress-module" key={module.id}>
                <h3>
                  {text.module} <bdi>{numberFormat.format(module.number)}</bdi>
                  {' — '}
                  {module.title[language] || module.title.en}
                </h3>
                <div className="progress-table">
                  {module.lessons.map((lesson) => {
                    const complete = isLessonCompleted(lesson.id)
                    const score = quizScores[String(lesson.id)]
                    const title = lesson.title[language] || lesson.title.en
                    return (
                      <article
                        className={`progress-row${complete ? ' completed' : ''}`}
                        key={lesson.id}
                      >
                        <div className="progress-row-status">
                          {complete
                            ? <CheckCircle2 aria-hidden="true" size={20} />
                            : <Circle aria-hidden="true" size={20} />}
                          <span>
                            {text.module} <bdi>{numberFormat.format(module.number)}</bdi>
                            {' · '}
                            {ui.quiz.lesson} <bdi>{numberFormat.format(lesson.id)}</bdi>
                          </span>
                        </div>
                        <h4>{title}</h4>
                        <p className="progress-row-score">
                          {text.latestScore}:{' '}
                          <bdi>{score ? percentage(language, score.percentage) : text.noScore}</bdi>
                        </p>
                        <div className="progress-row-actions">
                          <button
                            aria-pressed={complete}
                            className={complete ? 'btn btn-secondary btn-small' : 'btn btn-outline btn-small'}
                            onClick={() => toggleLessonComplete(lesson.id)}
                            type="button"
                          >
                            {complete ? text.markIncomplete : text.markComplete}
                          </button>
                          <Link className="btn btn-outline btn-small" to={`/lesson/${lesson.id}`}>
                            {text.openLesson}
                          </Link>
                          <Link className="btn btn-primary btn-small" to={`/quizzes?lesson=${lesson.id}`}>
                            {text.takeQuiz}
                          </Link>
                        </div>
                      </article>
                    )
                  })}
                </div>
              </section>
            ))}
          </div>
        </section>

        <section className="progress-backup card" aria-labelledby="progress-backup-title">
          <div>
            <h2 id="progress-backup-title">{text.backup.title}</h2>
            <p>{text.backup.description}</p>
          </div>
          <div className="progress-backup-actions">
            <button className="btn btn-outline" onClick={exportProgress} type="button">
              <Download aria-hidden="true" size={17} />
              {text.backup.export}
            </button>
            <button
              className="btn btn-primary"
              onClick={() => importFileRef.current?.click()}
              type="button"
            >
              <Upload aria-hidden="true" size={17} />
              {text.backup.import}
            </button>
            <input
              accept=".json,application/json"
              aria-label={text.backup.import}
              onChange={importProgress}
              ref={importFileRef}
              type="file"
              hidden
            />
          </div>
          {backupStatus && (
            <p className={`progress-backup-status ${backupStatus.type}`} role={backupStatus.type === 'error' ? 'alert' : 'status'}>
              {backupStatus.message}
            </p>
          )}
        </section>

        <section className="progress-reset card">
          {!confirmReset ? (
            <button
              className="btn btn-outline"
              onClick={() => setConfirmReset(true)}
              type="button"
            >
              <RotateCcw aria-hidden="true" size={17} />
              {text.reset}
            </button>
          ) : (
            <div className="progress-reset-confirm" role="alert">
              <div>
                <h2>{text.resetConfirmTitle}</h2>
                <p>{text.resetConfirmMessage}</p>
              </div>
              <div className="progress-row-actions">
                <button
                  className="btn btn-outline"
                  onClick={() => setConfirmReset(false)}
                  type="button"
                >
                  {text.cancelReset}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    resetAllProgress()
                    setConfirmReset(false)
                  }}
                  type="button"
                >
                  {text.confirmReset}
                </button>
              </div>
            </div>
          )}
        </section>

        <Link className="btn btn-outline progress-home-link" to="/">
          {text.backHome}
        </Link>
      </div>
    </section>
  )
}
