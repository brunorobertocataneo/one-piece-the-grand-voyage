'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function BrookScene() {
  const section = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLDivElement>(null)
  const fog = useRef<HTMLDivElement>(null)
  const slash = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(portrait.current, { opacity: 0, yPercent: 14, scale: 0.94 })
        gsap.set(story.current, { opacity: 0, y: 18, clipPath: 'inset(0 100% 0 0)' })
        gsap.set(slash.current, { opacity: 0, scaleX: 0 })
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: '+=220%',
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        timeline
          .to(portrait.current, { opacity: 1, yPercent: 0, scale: 1, duration: 0.48, ease: 'none' }, 0)
          .to(fog.current, { xPercent: 12, opacity: 0.5, duration: 0.65, ease: 'none' }, 0)
          .to(slash.current, { opacity: 1, duration: 0.04, ease: 'none' }, 0.48)
          .to(slash.current, { scaleX: 1, duration: 0.22, ease: 'power2.out' }, 0.48)
          .to(story.current, { opacity: 1, y: 0, clipPath: 'inset(0 0% 0 0)', duration: 0.28, ease: 'none' }, 0.51)
          .to(slash.current, { opacity: 0, duration: 0.16, ease: 'none' }, 0.7)
          .to({}, { duration: 0.28 })
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="brook-section" id="brook" ref={section} aria-labelledby="brook-title">
      <div className="brook-background" aria-hidden="true" />
      <div className="brook-shade" aria-hidden="true" />
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>THRILLER BARK <span className="scene-cross">✦</span> CAPÍTULO 09</span></div>
      <div className="brook-art" ref={portrait}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-x0D0hDajR0tie4IC27nSMgjOxfENEo.png" alt="Brook, o músico esqueleto, empunhando sua espada" /></div>
      <div className="brook-fog" ref={fog} aria-hidden="true" />
      <div className="brook-slash" ref={slash} aria-hidden="true" />
      <div className="brook-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 09 <span>／</span> O MÚSICO</span><h2 id="brook-title"><em>BROOK</em></h2></div>
        <div className="story-copy"><span className="story-quote">UMA PROMESSA QUE ATRAVESSA OS MARES</span><p>Músico e espadachim, Brook voltou à vida graças à Yomi Yomi no Mi. Sua canção atravessa a névoa em busca do reencontro com Laboon.</p><span className="story-end">UMA CANÇÃO QUE NUNCA TERMINA <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM MÚSICO</span><span>09 / 10</span></div>
    </section>
  )
}
