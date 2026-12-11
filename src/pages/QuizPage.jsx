import { Link } from 'react-router-dom'

export default function QuizPage() {
  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>Quizzes</h1>
          <p>Interactive quizzes will be developed in a later phase.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
