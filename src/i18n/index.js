import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import en from './en.json'
import vi from './vi.json'

// Always begin in English. Language changes are explicit and are not persisted.
i18n.use(initReactI18next).init({
  resources: { en: { translation: en }, vi: { translation: vi } },
  supportedLngs: ['en', 'vi'],
  lng: 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
