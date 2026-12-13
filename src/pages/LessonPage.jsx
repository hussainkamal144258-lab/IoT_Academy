import { Link, useParams } from 'react-router-dom'
import { useLanguage } from '../context/languageContext.js'
import LessonViewer from '../components/lesson/LessonViewer.jsx'
import NotesManager from '../components/common/NotesManager.jsx'
import { LESSONS_BY_ID } from '../data/lessons/index.js'

const missingCopy = {
  en: { title: 'Lesson not available', message: 'This lesson could not be found. Choose a lesson from the curriculum.', back: 'Back to Curriculum' },
  rw: { title: 'Isomo ntiriboneka', message: 'Iri somo ntiryabonetse. Hitamo isomo mu nteganyanyigisho.', back: 'Subira ku nteganyanyigisho' },
  ar: { title: 'الدرس غير متاح', message: 'لم نعثر على هذا الدرس. اختر درسًا من المنهج.', back: 'العودة إلى المنهج' },
}

export default function LessonPage() {
  const { lessonId } = useParams()
  const { language, isRTL } = useLanguage()
  const id = Number(lessonId)
  const lesson = Number.isInteger(id) ? LESSONS_BY_ID[id] : undefined

  if (!lesson) {
    const copy = missingCopy[language] || missingCopy.en
    return (
      <section className="section placeholder-page">
        <div className="container">
          <div className="card placeholder-card">
            <h1>{copy.title}</h1>
            <p>{copy.message}</p>
            <Link className="btn btn-primary" to="/curriculum">{copy.back}</Link>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="section" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <LessonViewer lesson={lesson} />
        <NotesManager lessonId={id} />
      </div>
    </section>
  )
}
