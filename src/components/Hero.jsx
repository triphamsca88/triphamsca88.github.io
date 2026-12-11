import { useEffect, useRef } from 'react'
import { ArrowRight } from 'lucide-react'
import { useLocalized } from '../i18n/useLocalized.js'
import profile from '../data/profile.js'
import { asset } from '../utils/asset.js'
import { scrollToSection } from '../sections.js'
import { useReducedMotion } from '../hooks/useReducedMotion.js'
import heroMotionPhoto from '../assets/hero-port-motion.webp'
import { startHeroMotion } from './heroMotion.js'

/* global __HERO_V__ */
const HERO_SRC = `img/hero_tech_port_1920.webp${typeof __HERO_V__ === 'string' ? `?v=${__HERO_V__}` : ''}`

export default function Hero() {
  const { t, L, lang } = useLocalized()
  const reduced = useReducedMotion()
  const motionRef = useRef(null)
  useEffect(() => startHeroMotion(motionRef.current, heroMotionPhoto), [])
  const go = (id) => (e) => {
    e.preventDefault()
    scrollToSection(id, reduced)
  }
  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <img
        className="hero__img"
        src={asset(HERO_SRC)}
        srcSet={`${asset(`img/hero_tech_port_960.webp?v=${__HERO_V__}`)} 960w, ${asset(HERO_SRC)} 1821w`}
        sizes="(min-width: 992px) calc(100vw - 288px), 100vw"
        width="1821"
        height="864"
        alt={L("Container ship at a seaport, connected to cloud data, analytics, warehousing, location and transport icons")}
        fetchPriority="high"
      />
      <canvas
        ref={motionRef}
        className="hero__img hero__motion"
        width="1821"
        height="864"
        aria-hidden="true"
      />
      <div className="hero__inner">
        <div className="hero__panel">
          <span className="hero__eyebrow">{t('hero.greeting')}</span>
          <h1 className="hero__name" id="hero-name">{lang === 'vi' ? profile.nameVi : profile.name}</h1>
          <p className="hero__intro">{L(profile.intro)}</p>
          <div className="hero__actions">
            <a className="btn btn--primary" href="#about" onClick={go('about')}>
              {t('hero.aboutBtn')} <ArrowRight aria-hidden="true" />
            </a>
            <a className="btn btn--ghost" href="#experience" onClick={go('experience')}>
              {t('hero.experienceBtn')}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
