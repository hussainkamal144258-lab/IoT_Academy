import { CheckCircle2, CircleHelp } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import QuizEngine from '../components/lesson/QuizEngine.jsx'
import { useLanguage } from '../context/languageContext.js'
import { useProgress } from '../context/progressContext.js'
import { MODULES_META } from '../data/curriculumMeta.js'
import { LESSONS_BY_ID } from '../data/lessons/index.js'

function formatPercent(language, value) {
  return new Intl.NumberFormat(language, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(value / 100)
}

export default function QuizPage() {
  const { language, isRTL, ui } = useLanguage()
  const { quizScores } = useProgress()
  const [searchParams, setSearchParams] = useSearchParams()
  const requestedLesson = Number(searchParams.get('lesson'))
  const selectedLessonId = Number.isInteger(requestedLesson)
    && requestedLesson >= 1
    && requestedLesson <= 20
    ? requestedLesson
    : 1
  const text = ui.quiz
  const selectedLesson = LESSONS_BY_ID[selectedLessonId]
  const selectedContent = selectedLesson?.[language] || selectedLesson?.en
  const selectedMeta = MODULES_META
    .flatMap((module) => module.lessons)
    .find((lesson) => lesson.id === selectedLessonId)

  const chooseLesson = (lessonId) => {
    setSearchParams({ lesson: String(lessonId) })
  }

  return (
    <section className="section" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container quiz-hub">
        <header className="section-header">
          <p className="eyebrow">{text.chooseLesson}</p>
          <h1>{text.title}</h1>
          <p>{text.subtitle}</p>
        </header>

        <div className="quiz-module-list">
          {MODULES_META.map((module) => {
            const moduleTitle = module.title[language] || module.title.en
            return (
              <section className="quiz-module" key={module.id}>
                <h2>{text.module} <bdi>{new Intl.NumberFormat(language).format(module.number)}</bdi>: {moduleTitle}</h2>
                <div className="quiz-lesson-grid">
                  {module.lessons.map((lessonMeta) => {
                    const title = lessonMeta.title[language] || lessonMeta.title.en
                    const score = quizScores[String(lessonMeta.id)]
                    const active = selectedLessonId === lessonMeta.id
                    return (
                      <button
                        aria-pressed={active}
                        className={`quiz-lesson-option${active ? ' active' : ''}`}
                        key={lessonMeta.id}
                        onClick={() => chooseLesson(lessonMeta.id)}
                        type="button"
                      >
                        <span className="quiz-lesson-icon" aria-hidden="true">
                          {score ? <CheckCircle2 size={19} /> : <CircleHelp size={19} />}
                        </span>
                        <span className="quiz-lesson-copy">
                          <span className="quiz-lesson-number">
                            {text.lesson} <bdi>{new Intl.NumberFormat(language).format(lessonMeta.id)}</bdi>
                          </span>
                          <strong>{title}</strong>
                          {score ? (
                            <span className="badge badge-green">
                              {text.latestScore}: <bdi>{formatPercent(language, score.percentage)}</bdi>
                            </span>
                          ) : (
                            <span className="quiz-not-taken">{text.noScore}</span>
                          )}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </section>
            )
          })}
        </div>

        {selectedContent ? (
          <QuizEngine
            key={selectedLessonId}
            lessonId={selectedLessonId}
            lessonTitle={selectedContent.title}
            questions={selectedContent.knowledgeCheck}
          />
        ) : selectedMeta ? (
          <section className="card quiz-card quiz-unavailable">
            <h2>{selectedMeta.title[language] || selectedMeta.title.en}</h2>
            <p>{text.unavailable}</p>
            <Link className="btn btn-outline" to={`/lesson/${selectedLessonId}`}>
              {ui.curriculum.openLesson}
            </Link>
          </section>
        ) : null}
      </div>
    </section>
  )
}
