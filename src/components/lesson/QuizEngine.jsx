import { useState } from 'react'
import { CheckCircle2, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/languageContext.js'
import { useProgress } from '../../context/progressContext.js'

export default function QuizEngine({
  lessonId,
  questions = [],
  lessonTitle,
  onComplete,
}) {
  const { language, isRTL, ui } = useLanguage()
  const {
    isLessonCompleted,
    toggleLessonComplete,
    saveQuizResult,
  } = useProgress()
  const text = ui.quiz
  const [questionIndex, setQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [result, setResult] = useState(null)
  const lessonComplete = isLessonCompleted(lessonId)

  if (questions.length === 0) {
    return (
      <section className="card quiz-card" dir={isRTL ? 'rtl' : 'ltr'}>
        <h2>{lessonTitle}</h2>
        <p>{text.noQuestions}</p>
      </section>
    )
  }

  const currentQuestion = questions[questionIndex]
  const selectedAnswer = answers[questionIndex]
  const answeredCount = Object.keys(answers).length
  const questionNumber = new Intl.NumberFormat(language).format(questionIndex + 1)
  const questionTotal = new Intl.NumberFormat(language).format(questions.length)
  const percentage = result
    ? new Intl.NumberFormat(language, { style: 'percent', maximumFractionDigits: 0 })
      .format(result.percentage / 100)
    : ''
  const progressPercent = ((questionIndex + 1) / questions.length) * 100

  const finishQuiz = () => {
    if (result || answeredCount !== questions.length) return
    const score = questions.reduce(
      (total, question, index) => total + (answers[index] === question.correctIndex ? 1 : 0),
      0,
    )
    const savedResult = saveQuizResult(lessonId, score, questions.length)
    setResult(savedResult)
    onComplete?.(savedResult)
  }

  const retakeQuiz = () => {
    setAnswers({})
    setQuestionIndex(0)
    setResult(null)
  }

  const encouragement = result?.percentage === 100
    ? text.encouragementPerfect
    : result?.passed
      ? text.encouragementPassed
      : text.encouragementTryAgain

  return (
    <section className="card quiz-card" dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="quiz-header">
        <p className="eyebrow">{text.lesson} {lessonId}</p>
        <h2>{lessonTitle}</h2>
        <p>
          {text.question} <bdi>{questionNumber}</bdi> {text.of} <bdi>{questionTotal}</bdi>
        </p>
        <div
          className="quiz-progress-track"
          role="progressbar"
          aria-label={text.progress}
          aria-valuemin={0}
          aria-valuemax={questions.length}
          aria-valuenow={questionIndex + 1}
        >
          <span style={{ width: `${progressPercent}%` }} />
        </div>
      </header>

      {!result ? (
        <>
          <fieldset className="quiz-question">
            <legend>{currentQuestion.question}</legend>
            <p className="quiz-answer-hint">{text.chooseAnswer}</p>
            <div className="quiz-options">
              {currentQuestion.options.map((option, optionIndex) => {
                const isSelected = selectedAnswer === optionIndex
                const isCorrect = selectedAnswer !== undefined
                  && optionIndex === currentQuestion.correctIndex
                const isIncorrect = isSelected && optionIndex !== currentQuestion.correctIndex
                const className = [
                  'quiz-option',
                  isCorrect ? 'correct' : '',
                  isIncorrect ? 'incorrect' : '',
                  isSelected ? 'selected' : '',
                ].filter(Boolean).join(' ')

                return (
                  <button
                    aria-pressed={isSelected}
                    className={className}
                    key={`${questionIndex}-${optionIndex}`}
                    onClick={() => setAnswers((current) => ({
                      ...current,
                      [questionIndex]: optionIndex,
                    }))}
                    type="button"
                  >
                    <span className="quiz-option-letter">{String.fromCharCode(65 + optionIndex)}</span>
                    <span>{option}</span>
                  </button>
                )
              })}
            </div>
          </fieldset>

          {selectedAnswer !== undefined && (
            <div className={selectedAnswer === currentQuestion.correctIndex
              ? 'quiz-feedback correct'
              : 'quiz-feedback incorrect'}
            >
              <strong>
                {selectedAnswer === currentQuestion.correctIndex ? text.correct : text.notQuite}
              </strong>
              {selectedAnswer !== currentQuestion.correctIndex && (
                <p>
                  {text.rightAnswer}{' '}
                  {currentQuestion.options[currentQuestion.correctIndex]}
                </p>
              )}
              <p><b>{text.why}</b> {currentQuestion.explanation}</p>
            </div>
          )}

          <div className="quiz-actions">
            <button
              className="btn btn-outline"
              disabled={questionIndex === 0}
              onClick={() => setQuestionIndex((current) => current - 1)}
              type="button"
            >
              {isRTL && <ChevronRight aria-hidden="true" size={18} />}
              {text.previous}
              {!isRTL && <ChevronLeft aria-hidden="true" size={18} />}
            </button>
            {questionIndex < questions.length - 1 ? (
              <button
                className="btn btn-primary"
                disabled={selectedAnswer === undefined}
                onClick={() => setQuestionIndex((current) => current + 1)}
                type="button"
              >
                {text.next}
                {isRTL ? <ChevronLeft aria-hidden="true" size={18} /> : <ChevronRight aria-hidden="true" size={18} />}
              </button>
            ) : (
              <button
                className="btn btn-primary"
                disabled={answeredCount !== questions.length}
                onClick={finishQuiz}
                type="button"
              >
                {text.finish}
              </button>
            )}
          </div>
        </>
      ) : (
        <div className="quiz-result">
          <CheckCircle2 aria-hidden="true" className="quiz-result-icon" size={42} />
          <h3>{text.score}</h3>
          <p className="quiz-score">
            <bdi>{new Intl.NumberFormat(language).format(result.score)} / {new Intl.NumberFormat(language).format(result.total)}</bdi>
            {' '}(<bdi>{percentage}</bdi>)
          </p>
          <p>{encouragement}</p>
          <div className="quiz-result-actions">
            {!lessonComplete && (
              <button
                className="btn btn-secondary"
                onClick={() => toggleLessonComplete(lessonId)}
                type="button"
              >
                {text.markLessonComplete}
              </button>
            )}
            {lessonComplete && <span className="badge badge-green">{text.lessonCompleted}</span>}
            {Number(lessonId) < 20 && (
              <Link className="btn btn-primary" to={`/lesson/${Number(lessonId) + 1}`}>
                {text.nextLesson}
              </Link>
            )}
            <button className="btn btn-outline" onClick={retakeQuiz} type="button">
              <RotateCcw aria-hidden="true" size={16} />
              {text.retake}
            </button>
          </div>
        </div>
      )}
    </section>
  )
}
