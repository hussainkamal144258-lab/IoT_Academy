import { useState } from 'react'
import { Download, Printer } from 'lucide-react'
import { useLanguage } from '../../context/languageContext.js'
import { useProgress } from '../../context/progressContext.js'

const ARTWORK_STUDENT_NAME = 'Hussein Kamal'

export default function CertificateCard() {
  const { language, isRTL, ui } = useLanguage()
  const {
    completedCount,
    totalLessons,
    studentName,
    setStudentName,
  } = useProgress()
  const text = ui.progressPage.certificate
  const [certificateDate, setCertificateDate] = useState('')
  const [downloadError, setDownloadError] = useState('')
  const dateValue = certificateDate ? new Date(`${certificateDate}T12:00:00`) : null
  const formattedDate = dateValue
    ? new Intl.DateTimeFormat(language, { month: 'long', day: 'numeric', year: 'numeric' }).format(dateValue)
    : '—'
  const trimmedStudentName = studentName.trim()
  const showNameOverlay = Boolean(trimmedStudentName && trimmedStudentName !== ARTWORK_STUDENT_NAME)
  const showDateOverlay = Boolean(dateValue)
  const nameLength = Math.max(trimmedStudentName.length || text.studentNameFallback.length, 1)
  const nameFontScale = Math.min(8.5, 100 * 0.558 / (nameLength * 0.58))

  function downloadImage() {
    setDownloadError('')
    const image = new Image()
    image.onerror = (error) => {
      console.error('Unable to render the IOT_Academy certificate image.', error)
      setDownloadError(text.downloadError)
    }
    image.onload = () => {
      try {
        const canvas = document.createElement('canvas')
        canvas.width = image.naturalWidth
        canvas.height = image.naturalHeight
        const context = canvas.getContext('2d')
        if (!context) {
          console.error('Canvas rendering is unavailable for the IOT_Academy certificate.')
          setDownloadError(text.downloadError)
          return
        }

        context.drawImage(image, 0, 0)
        if (showNameOverlay) {
          context.fillStyle = '#fffdf8'
          context.fillRect(174, 442, 420, 78)
          context.fillStyle = '#122a45'
          context.textAlign = 'center'
          context.textBaseline = 'middle'
          let nameFontSize = 62
          do {
            context.font = `italic ${nameFontSize}px "Brush Script MT", "Segoe Script", cursive`
            if (context.measureText(trimmedStudentName).width <= 500) break
            nameFontSize -= 2
          } while (nameFontSize > 30)
          context.fillText(trimmedStudentName, 384, 480, 500)
        }

        if (showDateOverlay) {
          context.fillStyle = '#fffdf8'
          context.fillRect(77, 605, 614, 38)
          context.fillStyle = '#1b1b1b'
          context.font = '20px Arial, sans-serif'
          context.textAlign = 'center'
          context.fillText(`${text.completionDate}: ${formattedDate}`, 384, 624, 600)
        }

        canvas.toBlob((blob) => {
          if (!blob) {
            console.error('Unable to create the IOT_Academy certificate PNG.')
            setDownloadError(text.downloadError)
            return
          }
          const imageUrl = URL.createObjectURL(blob)
          const link = document.createElement('a')
          link.href = imageUrl
          link.download = 'iot-academy-certificate.png'
          document.body.append(link)
          link.click()
          link.remove()
          window.setTimeout(() => URL.revokeObjectURL(imageUrl), 1000)
        }, 'image/png')
      } catch (error) {
        console.error('Unable to download the IOT_Academy certificate image.', error)
        setDownloadError(text.downloadError)
      }
    }
    image.src = '/iot-academy-certificate.png'
  }

  return (
    <section className="certificate-panel" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="certificate-fields">
        <label className="certificate-name-field">
          <span>{text.nameLabel}</span>
          <input
            autoComplete="name"
            maxLength={100}
            onChange={(event) => setStudentName(event.target.value)}
            placeholder={text.namePlaceholder}
            value={studentName}
          />
        </label>
        <label className="certificate-name-field certificate-date-field">
          <span>{text.completionDate}</span>
          <input
            aria-label={text.completionDate}
            onChange={(event) => setCertificateDate(event.target.value)}
            type="date"
            value={certificateDate}
          />
        </label>
      </div>
      <article className="certificate-card">
        <div className="certificate-artwork">
          <img alt={text.artworkAlt} src="/iot-academy-certificate.png" />
          {showNameOverlay && (
            <span
              className="certificate-name-overlay"
              style={{ fontSize: `clamp(0.85rem, ${nameFontScale}cqw, 3.5rem)` }}
            >
              {trimmedStudentName}
            </span>
          )}
          {showDateOverlay && (
            <span className="certificate-date-overlay">
              {text.completionDate}: {formattedDate}
            </span>
          )}
        </div>
      </article>
      <div className="certificate-actions">
        <button className="btn btn-primary" onClick={() => window.print()} type="button">
          <Printer aria-hidden="true" size={17} />
          {text.print}
        </button>
        <button className="btn btn-outline" onClick={downloadImage} type="button">
          <Download aria-hidden="true" size={17} />
          {text.download}
        </button>
      </div>
      {downloadError && <p className="certificate-download-error" role="alert">{downloadError}</p>}
      <dl className="visually-hidden">
        <div><dt>{text.courseTitleLabel}</dt><dd>{text.courseTitle}</dd></div>
        <div><dt>{text.completedLessons}</dt><dd>{completedCount} / {totalLessons}</dd></div>
      </dl>
    </section>
  )
}
