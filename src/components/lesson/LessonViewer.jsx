import { useState } from 'react'
import { CheckCircle2, Circle, ChevronLeft, ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../../context/languageContext.js'
import { useProgress } from '../../context/progressContext.js'
import Accordion from '../common/Accordion.jsx'
import CircuitDiagram from './CircuitDiagram.jsx'
import ProjectChecklist from './ProjectChecklist.jsx'

const labels = {
  en: {
    lesson: 'Lesson', objectives: 'What you will learn', introduction: 'The big idea',
    everyday: 'An everyday example', steps: 'How it works, step by step',
    terms: 'Key words', examples: 'Try these examples', visual: 'Picture the system',
    activity: 'Build and try it', hardware: 'Safe hardware steps', wokwi: 'Try it in Wokwi',
    expected: 'What you should see', checklist: 'Project checklist',
    applications: 'Where people use this', mistakes: 'Common mistakes and fixes',
    quiz: 'Check what you learned', choose: 'Choose an answer',
    right: 'That is right!', wrong: 'Not quite. Read the explanation and try again.',
    summary: 'Quick recap', homework: 'Try this at home', complete: 'Mark lesson complete',
    completed: 'Lesson completed', previous: 'Previous lesson', next: 'Next lesson',
    allDone: 'You reached the end of the course!', project: 'Project', nav: 'Lesson navigation',
  },
  rw: {
    lesson: 'Isomo', objectives: 'Ibyo uziga', introduction: 'Igitekerezo nyamukuru',
    everyday: 'Urugero rwo mu buzima bwa buri munsi', steps: 'Uko bikora intambwe ku yindi',
    terms: 'Amagambo y’ingenzi', examples: 'Gerageza izi ngero', visual: 'Tekereza kuri sisitemu',
    activity: 'Yubake uyigerageze', hardware: 'Intambwe zo gukoresha ibikoresho mu mutekano',
    wokwi: 'Gerageza muri Wokwi', expected: 'Ibyo ukwiriye kubona',
    checklist: 'Urutonde rw’umushinga', applications: 'Aho abantu babikoresha',
    mistakes: 'Amakosa asanzwe n’uko uyakemura', quiz: 'Suzuma ibyo wize',
    choose: 'Hitamo igisubizo', right: 'Ni byo!', wrong: 'Si byo neza. Soma ibisobanuro wongere ugerageze.',
    summary: 'Incamake', homework: 'Gerageza iki mu rugo', complete: 'Shyira akamenyetso ko warangije isomo',
    completed: 'Isomo warirangije', previous: 'Isomo ribanza', next: 'Isomo rikurikira',
    allDone: 'Ugeze ku musozo w’amasomo!', project: 'Umushinga', nav: 'Kuyobora amasomo',
  },
  ar: {
    lesson: 'الدرس', objectives: 'ما ستتعلمه', introduction: 'الفكرة الرئيسية',
    everyday: 'مثال من الحياة اليومية', steps: 'كيف يعمل خطوة بخطوة',
    terms: 'كلمات مهمة', examples: 'جرّب هذه الأمثلة', visual: 'تصوّر النظام',
    activity: 'ابنِ وجرّب', hardware: 'خطوات الأجهزة الآمنة', wokwi: 'جرّب في Wokwi',
    expected: 'ما ينبغي أن تراه', checklist: 'قائمة المشروع',
    applications: 'أين يستخدمه الناس', mistakes: 'أخطاء شائعة وحلولها',
    quiz: 'تحقق مما تعلمته', choose: 'اختر إجابة',
    right: 'إجابة صحيحة!', wrong: 'ليس تمامًا. اقرأ الشرح وحاول مرة أخرى.',
    summary: 'مراجعة سريعة', homework: 'جرّب هذا في المنزل',
    complete: 'ضع علامة على إكمال الدرس', completed: 'أكملت الدرس',
    previous: 'الدرس السابق', next: 'الدرس التالي', allDone: 'وصلت إلى نهاية الدورة!',
    project: 'المشروع', nav: 'التنقل بين الدروس',
  },
}

function ListItems({ items }) {
  return (
    <ul className="lesson-bullet-list">
      {items.map((item, index) => <li key={`${index}-${item}`}>{item}</li>)}
    </ul>
  )
}

export default function LessonViewer({ lesson }) {
  const { language, isRTL } = useLanguage()
  const { completedLessons, toggleLesson } = useProgress()
  const [answers, setAnswers] = useState({})
  const text = labels[language] || labels.en
  const content = lesson[language] || lesson.en
  const completed = completedLessons.includes(String(lesson.id))

  return (
    <article className="lesson-viewer" dir={isRTL ? 'rtl' : 'ltr'}>
      <header className="lesson-hero">
        <p className="eyebrow">{text.lesson} {lesson.id}</p>
        <h1>{content.title}</h1>
        <p>{content.simpleIntroduction}</p>
        <button
          className={completed ? 'btn btn-secondary lesson-complete-btn' : 'btn btn-outline lesson-complete-btn'}
          onClick={() => toggleLesson(lesson.id)}
          type="button"
        >
          {completed ? <CheckCircle2 aria-hidden="true" size={18} /> : <Circle aria-hidden="true" size={18} />}
          {completed ? text.completed : text.complete}
        </button>
      </header>

      <div className="lesson-content-grid">
        <section className="card lesson-content-section">
          <h2>{text.objectives}</h2>
          <ListItems items={content.learningObjectives} />
        </section>

        <section className="card lesson-content-section">
          <h2>{text.everyday}: {content.everydayExample.title}</h2>
          <p>{content.everydayExample.description}</p>
        </section>

        <section className="card lesson-content-section">
          <h2>{text.steps}</h2>
          <ol className="lesson-steps">
            {content.detailedSteps.map((step, index) => (
              <li key={`${index}-${step.stepTitle}`}>
                <span className="lesson-step-number">{index + 1}</span>
                <div><h3>{step.stepTitle}</h3><p>{step.explanation}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="card lesson-content-section">
          <h2>{text.terms}</h2>
          <dl className="lesson-terms">
            {content.technicalTerms.map((term) => (
              <div key={term.term}><dt>{term.term}</dt><dd>{term.definition}</dd></div>
            ))}
          </dl>
        </section>

        <section className="card lesson-content-section">
          <h2>{text.examples}</h2>
          <div className="lesson-example-grid">
            {content.practicalExamples.map((example) => (
              <div className="lesson-example" key={example.title}>
                <h3>{example.title}</h3><p>{example.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="card lesson-content-section">
          <h2>{text.visual}</h2>
          <p className="badge badge-blue">{content.visualExplanation.diagramType}</p>
          <CircuitDiagram
            caption={content.visualExplanation.caption}
            lessonId={lesson.id}
            notes={content.visualExplanation.notes}
            showTabs={false}
          />
        </section>

        <section className="card lesson-content-section">
          <h2>{text.activity}: {content.practicalActivity.title}</h2>
          <CircuitDiagram
            expectedResult={content.practicalActivity.expectedResult}
            hardwareSteps={content.practicalActivity.hardwareSteps}
            initialMode="hardware"
            lessonId={lesson.id}
            wokwiSteps={content.practicalActivity.wokwiSteps}
          />
          <ProjectChecklist
            items={content.practicalActivity.checklistItems}
            key={lesson.id}
            projectId={`lesson-${lesson.id}`}
            title={text.checklist}
          />
        </section>

        <section className="card lesson-content-section">
          <h2>{text.applications}</h2>
          <div className="lesson-example-grid">
            {content.realWorldApplication.map((application) => (
              <div className="lesson-example" key={application.sector}>
                <h3>{application.sector}</h3><p>{application.example}</p>
              </div>
            ))}
          </div>
        </section>

        <Accordion title={text.mistakes} defaultOpen>
          <div className="lesson-example-grid">
            {content.commonMistakes.map(({ mistake, fix }) => (
              <div className="lesson-example" key={mistake}><h3>{mistake}</h3><p>{fix}</p></div>
            ))}
          </div>
        </Accordion>

        <section className="card lesson-content-section">
          <h2>{text.quiz}</h2>
          {content.knowledgeCheck.map((question, questionIndex) => {
            const selected = answers[questionIndex]
            return (
              <fieldset className="lesson-question" key={question.question}>
                <legend>{questionIndex + 1}. {question.question}</legend>
                {question.options.map((option, optionIndex) => (
                  <label key={`${questionIndex}-${optionIndex}`}>
                    <input
                      checked={selected === optionIndex}
                      name={`lesson-${lesson.id}-question-${questionIndex}`}
                      onChange={() => setAnswers((current) => ({ ...current, [questionIndex]: optionIndex }))}
                      type="radio"
                    />
                    <span>{option}</span>
                  </label>
                ))}
                {selected !== undefined && (
                  <p className={selected === question.correctIndex ? 'quiz-feedback correct' : 'quiz-feedback'}>
                    {selected === question.correctIndex ? text.right : text.wrong} {question.explanation}
                  </p>
                )}
              </fieldset>
            )
          })}
        </section>

        <section className="card lesson-content-section">
          <h2>{text.summary}</h2>
          <ListItems items={content.lessonSummary} />
        </section>

        <section className="card lesson-content-section">
          <h2>{text.homework}: {content.homeworkChallenge.title}</h2>
          <p>{content.homeworkChallenge.task}</p>
          <p><strong>{content.homeworkChallenge.hint}</strong></p>
        </section>
      </div>

      <nav className="lesson-pager" aria-label={text.nav}>
        {lesson.id > 1 ? (
          <Link className="btn btn-outline" to={`/lesson/${lesson.id - 1}`}>
            {isRTL ? <ChevronRight aria-hidden="true" size={18} /> : <ChevronLeft aria-hidden="true" size={18} />}
            {text.previous}
          </Link>
        ) : <span />}
        {lesson.id < 20 ? (
          <Link className="btn btn-primary" to={`/lesson/${lesson.id + 1}`}>
            {text.next}
            {isRTL ? <ChevronLeft aria-hidden="true" size={18} /> : <ChevronRight aria-hidden="true" size={18} />}
          </Link>
        ) : <strong>{text.allDone}</strong>}
      </nav>
    </article>
  )
}
