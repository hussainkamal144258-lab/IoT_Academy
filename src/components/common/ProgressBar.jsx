import { useLanguage } from '../../context/languageContext.js'

export default function ProgressBar({ percent = 0, label }) {
  const { language, isRTL, ui } = useLanguage()
  const numericPercent = Number(percent)
  const safePercent = Number.isFinite(numericPercent)
    ? Math.min(100, Math.max(0, numericPercent))
    : 0
  const formattedPercent = new Intl.NumberFormat(language, {
    style: 'percent',
    maximumFractionDigits: 0,
  }).format(safePercent / 100)

  return (
    <div className="progress-bar" dir={isRTL ? 'rtl' : 'ltr'}>
      {label && (
        <div className="progress-label">
          <span>{label}</span>
          <span>{formattedPercent}</span>
        </div>
      )}
      <div
        className="progress-track"
        role="progressbar"
        dir={isRTL ? 'rtl' : 'ltr'}
        aria-label={label || ui.progress.courseProgress}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safePercent}
        aria-valuetext={formattedPercent}
      >
        <div
          className="progress-fill"
          style={{ width: `${safePercent}%` }}
        />
      </div>
    </div>
  )
}
