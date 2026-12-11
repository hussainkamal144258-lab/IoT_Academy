import { useCallback, useEffect, useMemo, useState } from 'react'
import { LanguageContext } from './languageContext.js'
import { uiTranslations } from '../data/uiTranslations.js'

const LANGUAGE_STORAGE_KEY = 'iot_academy_lang'
const SUPPORTED_LANGUAGES = ['en', 'rw', 'ar']

function getInitialLanguage() {
  if (typeof window === 'undefined') return 'en'

  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  return SUPPORTED_LANGUAGES.includes(savedLanguage) ? savedLanguage : 'en'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)
  const setLanguage = useCallback((nextLanguage) => {
    if (!SUPPORTED_LANGUAGES.includes(nextLanguage)) {
      throw new RangeError(`Unsupported language: ${nextLanguage}`)
    }

    setLanguageState(nextLanguage)
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, nextLanguage)
  }, [])
  const isRTL = language === 'ar'
  const ui = uiTranslations[language] || uiTranslations.en

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
  }, [language, isRTL])

  const value = useMemo(
    () => ({ language, setLanguage, isRTL, ui }),
    [language, setLanguage, isRTL, ui],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
