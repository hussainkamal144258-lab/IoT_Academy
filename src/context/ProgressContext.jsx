import { useEffect, useMemo, useState } from 'react'
import { ProgressContext } from './progressContext.js'

const PROGRESS_STORAGE_KEY = 'iot_academy_progress'
const totalLessons = 20

function getInitialCompletedLessons() {
  if (typeof window === 'undefined') return []

  const savedProgress = window.localStorage.getItem(PROGRESS_STORAGE_KEY)
  if (!savedProgress) return []

  const parsedProgress = JSON.parse(savedProgress)
  if (!Array.isArray(parsedProgress)) {
    console.error('Saved IoT Academy progress must be an array of lesson IDs.')
    return []
  }

  return [...new Set(parsedProgress.filter((lessonId) => typeof lessonId === 'string'))]
}

export function ProgressProvider({ children }) {
  const [completedLessons] = useState(getInitialCompletedLessons)
  const progressPercent = Math.min(
    100,
    Math.round((completedLessons.length / totalLessons) * 100),
  )

  useEffect(() => {
    window.localStorage.setItem(
      PROGRESS_STORAGE_KEY,
      JSON.stringify(completedLessons),
    )
  }, [completedLessons])

  const value = useMemo(
    () => ({ completedLessons, totalLessons, progressPercent }),
    [completedLessons, progressPercent],
  )

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
