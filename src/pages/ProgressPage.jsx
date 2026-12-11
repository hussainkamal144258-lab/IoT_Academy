import { Link } from 'react-router-dom'
import ProgressBar from '../components/common/ProgressBar.jsx'
import { useLanguage } from '../context/languageContext.js'
import { useProgress } from '../context/progressContext.js'

export default function ProgressPage() {
  const { language, ui } = useLanguage()
  const { completedLessons, totalLessons, progressPercent } = useProgress()
  const numberFormat = new Intl.NumberFormat(language)

  return (
    <section className="section placeholder-page">
      <div className="container">
        <div className="card placeholder-card">
          <h1>{ui.progressPage.title}</h1>
          <p>
            <bdi>
              {numberFormat.format(completedLessons.length)} /{' '}
              {numberFormat.format(totalLessons)}
            </bdi>{' '}
            {ui.progressPage.completed}
          </p>
          <ProgressBar
            percent={progressPercent}
            label={ui.progress.courseProgress}
          />
          <Link className="btn btn-primary" to="/">
            {ui.progressPage.backHome}
          </Link>
        </div>
      </div>
    </section>
  )
}
