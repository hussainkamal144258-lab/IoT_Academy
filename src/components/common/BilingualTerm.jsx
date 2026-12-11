import { useLanguage } from '../../context/languageContext.js'

export default function BilingualTerm({
  enTerm,
  rwTerm,
  arTerm,
  showAll = false,
}) {
  const { language } = useLanguage()
  const terms = {
    en: enTerm,
    rw: rwTerm || enTerm,
    ar: arTerm || enTerm,
  }
  const allTranslations = [
    { term: arTerm, language: 'ar', dir: 'rtl' },
    { term: rwTerm, language: 'rw', dir: 'ltr' },
  ].filter(({ term }) => term && term !== enTerm)

  if (showAll) {
    return (
      <span className="bilingual-term">
        <span lang="en" dir="ltr">
          {enTerm}
        </span>{' '}
        {allTranslations.length > 0 && (
          <>
            (
            {allTranslations.map(({ term, language: termLanguage, dir }, index) => (
              <span key={termLanguage} lang={termLanguage} dir={dir}>
                {index > 0 && ' / '}
                {term}
              </span>
            ))}
            )
          </>
        )}
      </span>
    )
  }

  if (language === 'en' || terms[language] === enTerm) {
    return (
      <span
        className="bilingual-term"
        lang={language}
        dir={language === 'ar' ? 'rtl' : 'ltr'}
      >
        {terms[language] || enTerm}
      </span>
    )
  }

  return (
    <span className="bilingual-term">
      <span lang={language} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        {terms[language] || enTerm}
      </span>{' '}
      (
      <span lang="en" dir="ltr">
        {enTerm}
      </span>
      )
    </span>
  )
}
