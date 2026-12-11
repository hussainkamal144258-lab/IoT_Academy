import { Link } from 'react-router-dom'

export default function ProjectsPage() {
  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>Projects</h1>
          <p>Hands-on IoT projects will be developed in a later phase.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
