import { Link } from 'react-router-dom'

export default function CurriculumPage() {
  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>Curriculum</h1>
          <p>The learning modules will be developed in a later phase.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
