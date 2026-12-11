import { Link, useParams } from 'react-router-dom'

export default function LessonPage() {
  const { lessonId } = useParams()

  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>Lesson {lessonId}</h1>
          <p>Lesson materials will be added in a later learning phase.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
