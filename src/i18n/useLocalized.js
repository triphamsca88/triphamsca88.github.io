import { useTranslation } from 'react-i18next'
import vietnamese from './content.vi.json'

// Resolve reviewed Vietnamese copy while preserving the original English data.
export function useLocalized() {
  const { t, i18n } = useTranslation()
  const lang = i18n.resolvedLanguage === 'vi' ? 'vi' : 'en'
  const L = (field) => {
    if (field == null) return ''
    if (typeof field === 'string') return lang === 'vi' ? vietnamese[field] ?? field : field
    return lang === 'vi' ? vietnamese[field.en] ?? field.vi ?? field.en ?? '' : field.en ?? ''
  }
  return { t, i18n, lang, L }
}
