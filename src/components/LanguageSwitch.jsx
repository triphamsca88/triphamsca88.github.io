import { useTranslation } from 'react-i18next'
import '../styles/language-switch.css'

export default function LanguageSwitch() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'vi' ? 'vi' : 'en'
  return (
    <div className="language-switch" role="group" aria-label={t('language.label')}>
      {['en', 'vi'].map((code) => (
        <button key={code} type="button" lang={code} aria-pressed={lang === code}
          aria-label={t(code === 'en' ? 'language.english' : 'language.vietnamese')}
          onClick={() => i18n.changeLanguage(code)}>
          {code === 'en' ? 'EN' : 'VI'}
        </button>
      ))}
    </div>
  )
}
