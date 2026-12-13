import { useEffect, useState } from 'react'
import { Award, CheckCircle2, PartyPopper, X } from 'lucide-react'
import { useLanguage } from '../../context/languageContext.js'
import { useProgress } from '../../context/progressContext.js'

function ToastItem({ celebration, onDismiss }) {
  const { language, isRTL, ui } = useLanguage()
  const [leaving, setLeaving] = useState(false)
  const text = ui.progressPage.celebrations
  const numberFormat = new Intl.NumberFormat(language)
  const Icon = celebration.type === 'certificate'
    ? Award
    : celebration.type === 'module' ? PartyPopper : CheckCircle2
  const message = celebration.type === 'certificate'
    ? text.certificate
    : celebration.type === 'module'
      ? text.module.replace('{number}', numberFormat.format(celebration.number))
      : text.lesson

  useEffect(() => {
    let dismissTimeout
    const timer = window.setTimeout(() => {
      setLeaving(true)
      dismissTimeout = window.setTimeout(() => onDismiss(celebration.id), 180)
    }, 4500)
    return () => {
      window.clearTimeout(timer)
      if (dismissTimeout) window.clearTimeout(dismissTimeout)
    }
  }, [celebration.id, onDismiss])

  function dismiss() {
    if (leaving) return
    setLeaving(true)
    window.setTimeout(() => onDismiss(celebration.id), 180)
  }

  return (
    <aside
      className={`celebration-toast${leaving ? ' leaving' : ''}`}
      dir={isRTL ? 'rtl' : 'ltr'}
      role="status"
      aria-live="polite"
    >
      <Icon aria-hidden="true" size={22} />
      <p>{message}</p>
      <button
        aria-label={text.dismiss}
        className="celebration-toast-dismiss"
        onClick={dismiss}
        type="button"
      >
        <X aria-hidden="true" size={18} />
      </button>
    </aside>
  )
}

export default function CelebrationToast() {
  const { celebrationQueue, dismissCelebration } = useProgress()
  const celebration = celebrationQueue[0]
  if (!celebration) return null

  return (
    <ToastItem
      celebration={celebration}
      key={celebration.id}
      onDismiss={dismissCelebration}
    />
  )
}
