import { Compass } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useLanguage } from '../context/languageContext.js'

export default function NotFoundPage() {
  const { isRTL, ui } = useLanguage()
  const text = ui.notFound

  return (
    <section className="not-found section" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="container">
        <div className="not-found-card card">
          <span className="not-found-icon">
            <Compass aria-hidden="true" size={34} />
          </span>
          <p className="eyebrow">404 · {text.eyebrow}</p>
          <h1>{text.title}</h1>
          <p className="not-found-description">{text.description}</p>
          <div className="not-found-actions">
            <Link className="btn btn-primary" to="/">{text.home}</Link>
            <Link className="btn btn-outline" to="/curriculum">{text.curriculum}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
