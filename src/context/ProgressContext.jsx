import { useCallback, useEffect, useMemo, useState } from 'react'
import { ProgressContext } from './progressContext.js'
import { MODULES_META } from '../data/curriculumMeta.js'

const PROGRESS_STORAGE_KEY = 'iot_academy_progress_v1'
const LEGACY_PROGRESS_STORAGE_KEY = 'iot_academy_progress'
const CUSTOM_NOTES_STORAGE_KEY = 'iot_academy_custom_notes_v1'
const STUDENT_NAME_STORAGE_KEY = 'iot_academy_student_name'
const totalLessons = 20
const validLessonId = (lessonId) => {
  const id = Number(lessonId)
  return Number.isInteger(id) && id >= 1 && id <= totalLessons
}

function normalizeLessonIds(value) {
  if (!Array.isArray(value)) return []
  return [...new Set(value.filter(validLessonId).map(String))]
}

function normalizeQuizScores(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value)
      .filter(([lessonId, result]) =>
        validLessonId(lessonId)
        && result
        && Number.isInteger(result.score)
        && Number.isInteger(result.total)
        && result.total > 0,
      )
      .map(([lessonId, result]) => {
        const score = Math.max(0, Math.min(result.total, Math.round(result.score)))
        const total = Math.round(result.total)
        const percentage = Math.round((score / total) * 100)
        return [
          String(lessonId),
          {
            score,
            total,
            percentage,
            passed: percentage >= 70,
            completedAt: typeof result.completedAt === 'string'
              ? result.completedAt
              : new Date(0).toISOString(),
          },
        ]
      }),
  )
}

function normalizeProjectChecklist(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {}

  return Object.fromEntries(
    Object.entries(value)
      .filter(([projectId, steps]) =>
        typeof projectId === 'string'
        && projectId.trim()
        && Array.isArray(steps),
      )
      .map(([projectId, steps]) => [
        projectId,
        [...new Set(steps.filter((step) => Number.isInteger(step) && step >= 0))].sort((a, b) => a - b),
      ]),
  )
}

function normalizeCustomNotes(value) {
  if (!Array.isArray(value)) return []

  return value
    .filter((item) =>
      item
      && typeof item.id === 'string'
      && typeof item.title === 'string'
      && ['note', 'project', 'checklist'].includes(item.kind),
    )
    .map((item) => ({
      id: item.id,
      kind: item.kind,
      title: item.title,
      content: typeof item.content === 'string' ? item.content : '',
      tag: typeof item.tag === 'string' ? item.tag : '',
      lessonId: validLessonId(item.lessonId) ? String(item.lessonId) : '',
      completed: item.kind === 'checklist' && item.completed === true,
      updatedAt: typeof item.updatedAt === 'string' ? item.updatedAt : '',
    }))
}

function getInitialCustomNotes() {
  if (typeof window === 'undefined') return []
  try {
    return normalizeCustomNotes(JSON.parse(window.localStorage.getItem(CUSTOM_NOTES_STORAGE_KEY) || '[]'))
  } catch (error) {
    console.error('Unable to read saved IOT_Academy notes.', error)
    return []
  }
}

function getInitialStudentName() {
  if (typeof window === 'undefined') return ''
  try {
    return window.localStorage.getItem(STUDENT_NAME_STORAGE_KEY) || ''
  } catch (error) {
    console.error('Unable to read the saved IOT_Academy student name.', error)
    return ''
  }
}

function createCustomNoteId() {
  return typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function'
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(36).slice(2)}`
}

const emptyProgress = () => ({
  completedLessons: [],
  quizScores: {},
  completedProjects: [],
  projectChecklist: {},
  completionDate: null,
})

function parseProgress(rawValue) {
  if (!rawValue) return null
  const parsed = JSON.parse(rawValue)
  if (Array.isArray(parsed)) {
    const completedLessons = normalizeLessonIds(parsed)
    return {
      completedLessons,
      quizScores: {},
      completedProjects: [],
      projectChecklist: {},
      completionDate: completedLessons.length === totalLessons ? new Date().toISOString() : null,
    }
  }
  if (!parsed || typeof parsed !== 'object') return null
  const completedLessons = normalizeLessonIds(parsed.completedLessons)
  return {
    completedLessons,
    quizScores: normalizeQuizScores(parsed.quizScores),
    completedProjects: Array.isArray(parsed.completedProjects)
      ? [...new Set(parsed.completedProjects.filter((projectId) => typeof projectId === 'string'))]
      : [],
    projectChecklist: normalizeProjectChecklist(parsed.projectChecklist),
    completionDate: typeof parsed.completionDate === 'string'
      ? parsed.completionDate
      : completedLessons.length === totalLessons ? new Date().toISOString() : null,
  }
}

function getInitialProgress() {
  if (typeof window === 'undefined') return emptyProgress()
  try {
    const currentValue = window.localStorage.getItem(PROGRESS_STORAGE_KEY)
    const legacyValue = window.localStorage.getItem(LEGACY_PROGRESS_STORAGE_KEY)
    return parseProgress(currentValue) || parseProgress(legacyValue) || {
      ...emptyProgress(),
    }
  } catch (error) {
    console.error('Unable to read saved IOT_Academy progress.', error)
    return emptyProgress()
  }
}

function getProgressCelebrations(previousLessons, nextLessons, includeLessonCelebrations = true) {
  const previous = new Set(previousLessons)
  const next = new Set(nextLessons)
  const events = includeLessonCelebrations
    ? [...next].filter((lessonId) => !previous.has(lessonId)).map(() => ({ type: 'lesson' }))
    : []

  for (const module of MODULES_META) {
    const moduleLessonIds = module.lessons.map((item) => String(item.id))
    const wasComplete = moduleLessonIds.every((lessonId) => previous.has(lessonId))
    const isComplete = moduleLessonIds.every((lessonId) => next.has(lessonId))
    if (!wasComplete && isComplete) events.push({ type: 'module', number: module.number })
  }

  if (previous.size < totalLessons && next.size === totalLessons) {
    events.push({ type: 'certificate' })
  }
  return events
}

function parseProgressBackup(backup) {
  if (!backup || typeof backup !== 'object' || Array.isArray(backup) || backup.schemaVersion !== 1) {
    throw new TypeError('Unsupported IOT_Academy backup format.')
  }

  const savedProgress = backup.progress
  if (!savedProgress || typeof savedProgress !== 'object' || Array.isArray(savedProgress)) {
    throw new TypeError('The backup does not contain valid course progress.')
  }
  if (!Array.isArray(savedProgress.completedLessons) || !savedProgress.completedLessons.every(validLessonId)) {
    throw new TypeError('The backup contains invalid completed lesson IDs.')
  }
  if (!savedProgress.quizScores || typeof savedProgress.quizScores !== 'object' || Array.isArray(savedProgress.quizScores)) {
    throw new TypeError('The backup contains invalid quiz scores.')
  }
  for (const [lessonId, score] of Object.entries(savedProgress.quizScores)) {
    if (
      !validLessonId(lessonId)
      || !score
      || !Number.isInteger(score.score)
      || !Number.isInteger(score.total)
      || score.total < 1
      || score.score < 0
      || score.score > score.total
    ) {
      throw new TypeError('The backup contains invalid quiz scores.')
    }
  }
  if (
    !Array.isArray(savedProgress.completedProjects)
    || !savedProgress.completedProjects.every((projectId) => typeof projectId === 'string')
  ) {
    throw new TypeError('The backup contains invalid project progress.')
  }
  if (
    !savedProgress.projectChecklist
    || typeof savedProgress.projectChecklist !== 'object'
    || Array.isArray(savedProgress.projectChecklist)
    || !Object.entries(savedProgress.projectChecklist).every(([projectId, steps]) =>
      typeof projectId === 'string'
      && projectId.trim()
      && Array.isArray(steps)
      && steps.every((step) => Number.isInteger(step) && step >= 0),
    )
  ) {
    throw new TypeError('The backup contains invalid project checklists.')
  }
  if (
    savedProgress.completionDate !== null
    && (typeof savedProgress.completionDate !== 'string' || !Number.isFinite(Date.parse(savedProgress.completionDate)))
  ) {
    throw new TypeError('The backup contains an invalid completion date.')
  }

  if (!Array.isArray(backup.customNotes)) throw new TypeError('The backup contains invalid study notes.')
  if (!backup.customNotes.every((item) =>
    item
    && typeof item.id === 'string'
    && item.id.trim()
    && ['note', 'project', 'checklist'].includes(item.kind)
    && typeof item.title === 'string'
    && item.title.trim()
    && typeof item.content === 'string'
    && typeof item.tag === 'string'
    && (item.lessonId === '' || validLessonId(item.lessonId))
    && typeof item.completed === 'boolean'
    && typeof item.updatedAt === 'string',
  )) {
    throw new TypeError('The backup contains invalid study notes.')
  }
  const customNotes = normalizeCustomNotes(backup.customNotes)
  if (customNotes.length !== backup.customNotes.length) {
    throw new TypeError('The backup contains invalid study notes.')
  }
  if (
    typeof backup.studentName !== 'string'
    || backup.studentName.length > 100
  ) {
    throw new TypeError('The backup contains an invalid student name.')
  }

  const progress = parseProgress(JSON.stringify(savedProgress))
  if (!progress) throw new TypeError('The backup does not contain valid course progress.')
  return { progress, customNotes, studentName: backup.studentName }
}

export function ProgressProvider({ children }) {
  const [progress, setProgress] = useState(getInitialProgress)
  const [customNotes, setCustomNotes] = useState(getInitialCustomNotes)
  const [studentName, setStudentNameState] = useState(getInitialStudentName)
  const [celebrationQueue, setCelebrationQueue] = useState([])
  const completedLessons = progress.completedLessons
  const quizScores = progress.quizScores
  const completedProjects = progress.completedProjects
  const projectChecklist = progress.projectChecklist
  const completedCount = completedLessons.length
  const progressPercent = Math.min(100, Math.round((completedCount / totalLessons) * 100))
  const quizzesCompletedCount = Object.keys(quizScores).length
  const averageQuizScore = quizzesCompletedCount
    ? Math.round(
      Object.values(quizScores).reduce((sum, result) => sum + result.percentage, 0)
      / quizzesCompletedCount,
    )
    : 0

  const isLessonCompleted = useCallback(
    (lessonId) => completedLessons.includes(String(lessonId)),
    [completedLessons],
  )

  const enqueueCelebrations = useCallback((events) => {
    if (!events.length) return
    const timestamp = Date.now()
    setCelebrationQueue((current) => [
      ...current,
      ...events.map((event, index) => ({
        ...event,
        id: `${timestamp}-${index}-${Math.random().toString(36).slice(2)}`,
      })),
    ])
  }, [])

  const dismissCelebration = useCallback((id) => {
    setCelebrationQueue((current) => current.filter((event) => event.id !== id))
  }, [])

  const toggleLessonComplete = useCallback((lessonId) => {
    if (!validLessonId(lessonId)) {
      throw new RangeError(`Invalid lesson ID: ${lessonId}`)
    }
    const id = String(lessonId)
    const wasCompleted = completedLessons.includes(id)
    setProgress((current) => {
      const completed = current.completedLessons.includes(id)
        ? current.completedLessons.filter((completedId) => completedId !== id)
        : [...current.completedLessons, id]
      return {
        ...current,
        completedLessons: completed,
        completionDate: completed.length === totalLessons
          ? current.completionDate || new Date().toISOString()
          : null,
      }
    })
    if (!wasCompleted) {
      enqueueCelebrations(getProgressCelebrations(completedLessons, [...completedLessons, id]))
    }
  }, [completedLessons, enqueueCelebrations])

  const saveQuizResult = useCallback((lessonId, score, total) => {
    if (!validLessonId(lessonId)) throw new RangeError(`Invalid lesson ID: ${lessonId}`)
    if (!Number.isInteger(total) || total < 1) throw new RangeError('Quiz total must be a positive integer.')
    if (!Number.isInteger(score) || score < 0 || score > total) {
      throw new RangeError('Quiz score must be an integer between zero and the total.')
    }

    const result = {
      score,
      total,
      percentage: Math.round((score / total) * 100),
      passed: (score / total) * 100 >= 70,
      completedAt: new Date().toISOString(),
    }
    setProgress((current) => ({
      ...current,
      quizScores: { ...current.quizScores, [String(lessonId)]: result },
    }))
    return result
  }, [])

  const setProjectCompleted = useCallback((projectId, isComplete) => {
    if (typeof projectId !== 'string' || !projectId.trim()) {
      throw new TypeError('Project ID must be a non-empty string.')
    }
    setProgress((current) => ({
      ...current,
      completedProjects: isComplete
        ? [...new Set([...current.completedProjects, projectId])]
        : current.completedProjects.filter((id) => id !== projectId),
    }))
  }, [])

  const setProjectChecklist = useCallback((projectId, checkedSteps, totalSteps) => {
    if (typeof projectId !== 'string' || !projectId.trim()) {
      throw new TypeError('Project ID must be a non-empty string.')
    }
    if (!Array.isArray(checkedSteps) || !Number.isInteger(totalSteps) || totalSteps < 0) {
      throw new TypeError('Project checklist steps must be an array and total steps must be a non-negative integer.')
    }

    const normalizedSteps = [...new Set(
      checkedSteps.filter((step) => Number.isInteger(step) && step >= 0 && step < totalSteps),
    )].sort((a, b) => a - b)

    setProgress((current) => ({
      ...current,
      projectChecklist: {
        ...current.projectChecklist,
        [projectId]: normalizedSteps,
      },
      completedProjects: normalizedSteps.length === totalSteps && totalSteps > 0
        ? [...new Set([...current.completedProjects, projectId])]
        : current.completedProjects.filter((id) => id !== projectId),
    }))
  }, [])

  const setStudentName = useCallback((name) => {
    if (typeof name !== 'string') throw new TypeError('Student name must be a string.')
    setStudentNameState(name.slice(0, 100))
  }, [])

  const importProgressBackup = useCallback((backup) => {
    const imported = parseProgressBackup(backup)
    const celebrations = getProgressCelebrations(
      completedLessons,
      imported.progress.completedLessons,
      false,
    )
    setProgress(imported.progress)
    setCustomNotes(imported.customNotes)
    setStudentNameState(imported.studentName)
    enqueueCelebrations(celebrations)
  }, [completedLessons, enqueueCelebrations])

  const addCustomNote = useCallback((note) => {
    const item = normalizeCustomNotes([{
      ...note,
      id: createCustomNoteId(),
      updatedAt: new Date().toISOString(),
    }])[0]
    if (!item || !item.title.trim()) throw new TypeError('A custom note needs a title.')
    setCustomNotes((current) => [...current, item])
    return item.id
  }, [])

  const updateCustomNote = useCallback((noteId, updates) => {
    setCustomNotes((current) => current.map((item) => {
      if (item.id !== noteId) return item
      const updated = normalizeCustomNotes([{
        ...item,
        ...updates,
        id: item.id,
        updatedAt: new Date().toISOString(),
      }])[0]
      if (!updated || !updated.title.trim()) throw new TypeError('A custom note needs a title.')
      return updated
    }))
  }, [])

  const deleteCustomNote = useCallback((noteId) => {
    setCustomNotes((current) => current.filter((item) => item.id !== noteId))
  }, [])

  const resetAllProgress = useCallback(() => {
    setProgress(emptyProgress())
    try {
      window.localStorage.removeItem(LEGACY_PROGRESS_STORAGE_KEY)
    } catch (error) {
      console.error('Unable to remove legacy IOT_Academy progress.', error)
    }
  }, [])

  const earnedBadges = useMemo(() => {
    const badges = []
    if (completedCount >= 1) badges.push('first-step')
    if (quizzesCompletedCount >= 1) badges.push('quiz-explorer')
    if (completedCount >= 10) badges.push('halfway-hero')
    if (completedProjects.length > 0) badges.push('iot-builder')
    if (completedCount >= totalLessons) badges.push('master-maker')
    return badges
  }, [completedCount, quizzesCompletedCount, completedProjects.length])

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress))
    } catch (error) {
      console.error('Unable to save IOT_Academy progress.', error)
    }
  }, [progress])

  useEffect(() => {
    try {
      window.localStorage.setItem(CUSTOM_NOTES_STORAGE_KEY, JSON.stringify(customNotes))
    } catch (error) {
      console.error('Unable to save IOT_Academy notes.', error)
    }
  }, [customNotes])

  useEffect(() => {
    try {
      if (studentName.trim()) {
        window.localStorage.setItem(STUDENT_NAME_STORAGE_KEY, studentName.trim())
      } else {
        window.localStorage.removeItem(STUDENT_NAME_STORAGE_KEY)
      }
    } catch (error) {
      console.error('Unable to save the IOT_Academy student name.', error)
    }
  }, [studentName])

  const value = useMemo(
    () => ({
      ...progress,
      customNotes,
      studentName,
      setStudentName,
      celebrationQueue,
      dismissCelebration,
      completedLessons,
      quizScores,
      completedProjects,
      projectChecklist,
      totalLessons,
      completedCount,
      progressPercent,
      quizzesCompletedCount,
      averageQuizScore,
      earnedBadges,
      isLessonCompleted,
      toggleLessonComplete,
      toggleLesson: toggleLessonComplete,
      saveQuizResult,
      setProjectCompleted,
      setProjectChecklist,
      importProgressBackup,
      addCustomNote,
      updateCustomNote,
      deleteCustomNote,
      resetAllProgress,
    }),
    [
      progress,
      customNotes,
      studentName,
      setStudentName,
      celebrationQueue,
      dismissCelebration,
      completedLessons,
      quizScores,
      completedProjects,
      projectChecklist,
      completedCount,
      progressPercent,
      quizzesCompletedCount,
      averageQuizScore,
      earnedBadges,
      isLessonCompleted,
      toggleLessonComplete,
      saveQuizResult,
      setProjectCompleted,
      setProjectChecklist,
      importProgressBackup,
      addCustomNote,
      updateCustomNote,
      deleteCustomNote,
      resetAllProgress,
    ],
  )

  return (
    <ProgressContext.Provider value={value}>
      {children}
    </ProgressContext.Provider>
  )
}
