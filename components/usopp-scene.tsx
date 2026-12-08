'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function UsoppScene() {
  const section = useRef<HTMLElement>(null)
  const image = useRef<HTMLDivElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(image.current, { opacity: 0, clipPath: 'inset(100% 0 0 0)' })
        gsap.set(story.current, { opacity: 0, y: 25 })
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
          .to(opening.current, { opacity: 0, duration: 0.2, ease: 'none' }, 0.08)
          .to(image.current, { opacity: 1, clipPath: 'inset(0 0 0 0)', duration: 0.55, ease: 'none' }, 0.18)
          .to(story.current, { opacity: 1, y: 0, duration: 0.25, ease: 'none' }, 0.75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="usopp-section" id="usopp" ref={section} aria-labelledby="usopp-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>VILA SYRUP <span className="scene-cross">✦</span> CAPÍTULO 04</span></div>
      <div className="scene-opening usopp-opening" ref={opening}><span>O ATIRADOR</span><p>Toda grande história<br />começa com coragem.</p></div>
      <div ref={image} className="usopp-image"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-hxh7TINNwAsrMO1UEm8U6CDmKolxmK.png" alt="Usopp sorri e levanta o polegar, pronto para uma aventura" /></div>
      <div className="usopp-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 04 <span>／</span> O ATIRADOR</span><h2 id="usopp-title"><em>USOPP</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE SER UM BRAVO GUERREIRO DO MAR</span><p>Na Vila Syrup, Luffy e seus companheiros conhecem Usopp, um contador de histórias com uma pontaria extraordinária. Por trás de suas aventuras inventadas vive o sonho de navegar pelos mares e se tornar um bravo guerreiro.</p><span className="story-end">A AVENTURA ESTÁ APENAS COMEÇANDO <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM BRAVO GUERREIRO</span><span>04 / 10</span></div>
    </section>
  )
}
