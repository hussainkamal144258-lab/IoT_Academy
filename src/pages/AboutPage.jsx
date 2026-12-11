import { Link } from 'react-router-dom'

export default function AboutPage() {
  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>About IOT_Academy</h1>
          <p>More about the platform will be shared in a later phase.</p>
          <Link className="btn btn-primary" to="/">
            Back to Home
          </Link>
        </div>
      </div>
    </section>
  )
}
