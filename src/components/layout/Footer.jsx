import { Link } from 'react-router-dom'
import { Cpu } from 'lucide-react'
import { useLanguage } from '../../context/languageContext.js'

export default function Footer() {
  const { ui } = useLanguage()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link className="footer-brand" to="/">
              <Cpu size={24} aria-hidden="true" />
              <span>{ui.brand.name}</span>
            </Link>
            <p>{ui.footer.courseSummary}</p>
            <p>{ui.footer.courseStats}</p>
            <p className="safety-note">{ui.footer.safety}</p>
          </div>

          <div>
            <h2>{ui.footer.exploreTitle}</h2>
            <nav
              className="footer-links"
              aria-label={ui.footer.navigationLabel}
            >
              <Link to="/curriculum">{ui.footer.links.curriculum}</Link>
              <Link to="/projects">{ui.footer.links.projects}</Link>
              <Link to="/quizzes">{ui.footer.links.quizzes}</Link>
              <Link to="/progress">{ui.footer.links.progress}</Link>
            </nav>
          </div>

          <div>
            <h2>{ui.footer.learnTitle}</h2>
            <p>{ui.footer.learnDescription}</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{ui.footer.brandLine}</span>
          <span>{ui.footer.slogan}</span>
        </div>
      </div>
    </footer>
  )
}
