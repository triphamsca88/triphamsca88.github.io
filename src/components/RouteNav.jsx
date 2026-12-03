import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SECTIONS, scrollToSection } from '../sections.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'

// Section menu laid out along a dashed shipping route; the active section lights up like a port of call.
export default function RouteNav({ active, onNavigate }) {
  const { t } = useTranslation()
  const reduced = useReducedMotion()
  const listRef = useRef(null)
  const [marker, setMarker] = useState(null)
  useEffect(() => {
    const list = listRef.current
    let disposed = false
    const measure = () => {
      if (disposed) return
      const link = list.querySelector('[aria-current="true"]')
      if (!link || !link.getClientRects().length) return
      const box = link.getBoundingClientRect()
      const base = list.getBoundingClientRect()
      setMarker({ top: box.top - base.top, height: box.height, width: box.width })
    }
    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(list)
    document.fonts?.ready.then(measure)
    return () => { disposed = true; observer.disconnect() }
  }, [active])
  return (
    <nav className="route-nav" aria-label={t('nav.primary')}>
      <ol ref={listRef}>
        <li className="route-nav__marker" aria-hidden="true" style={marker ? {
          transform: `translateY(${marker.top}px)`, height: marker.height, width: marker.width,
        } : { visibility: 'hidden' }} />
        {SECTIONS.map((s, i) => (
          <li key={s.id}>
            <a
              href={`#${s.id}`}
              aria-current={active === s.id ? 'true' : undefined}
              onClick={(e) => {
                e.preventDefault()
                onNavigate?.()
                scrollToSection(s.id, reduced)
              }}
            >
              <span className="route-nav__num">{String(i + 1).padStart(2, '0')}</span>
              {t(`nav.${s.id}`)}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
