import { Link } from 'react-router-dom'

export default function OverviewPage() {
  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>Course Overview</h1>
          <p>
            The course overview will be developed in a later learning phase.
          </p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
