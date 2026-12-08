'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimeWaves } from '@/components/anime-waves'

gsap.registerPlugin(ScrollTrigger)

export function JinbeScene() {
  const section = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLDivElement>(null)
  const water = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(portrait.current, { yPercent: 100, scale: 0.85 })
        gsap.set(water.current, { yPercent: 45, opacity: 0 })
        gsap.set('.jinbe-wave-layer', { yPercent: 105, xPercent: (i) => [-6, 6, -4][i] })
        gsap.set(story.current, { opacity: 0, y: 20 })
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: section.current,
            start: 'top top',
            end: '+=260%',
            pin: true,
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        timeline
          .to(portrait.current, { yPercent: 0, scale: 1, duration: 0.38, ease: 'none' }, 0)
          .to(water.current, { yPercent: 0, opacity: 1, duration: 0.35, ease: 'none' }, 0)
          .to(story.current, { opacity: 1, y: 0, duration: 0.2, ease: 'none' }, 0.25)
          .to(portrait.current, { scale: 1.22, duration: 0.34, ease: 'none' }, 0.42)
          .to(water.current, { scale: 1.2, duration: 0.34, ease: 'none' }, 0.42)
          .to('.jinbe-wave-layer', { yPercent: 0, xPercent: 0, duration: 0.26, stagger: 0.04, ease: 'none' }, 0.72)
          .to({}, { duration: 0.08 })
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="jinbe-section" id="jinbe" ref={section} aria-labelledby="jinbe-title">
      <div className="jinbe-background" aria-hidden="true" />
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>ILHA DOS HOMENS-PEIXE <span className="scene-cross">✦</span> CAPÍTULO 10</span></div>
      <div className="jinbe-water" ref={water} aria-hidden="true"><span /><span /><span /></div>
      <div className="jinbe-art" ref={portrait}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lYJto7LO8UqTPSsACvuKMd7e3N1pb3.png" alt="Jinbe lançando um golpe de karatê dos homens-peixe entre ondas de água" /></div>
      <div className="jinbe-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 10 <span>／</span> O TIMONEIRO</span><h2 id="jinbe-title"><em>JINBE</em></h2></div>
        <div className="story-copy"><span className="story-quote">A FORÇA DE UM MAR SEM FRONTEIRAS</span><p>Timoneiro dos Chapéus de Palha e mestre do karatê dos homens-peixe, Jinbe luta por um mundo onde todos possam navegar lado a lado.</p><span className="story-end">O MAR É GRANDE O BASTANTE PARA TODOS <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM TIMONEIRO</span><span>10 / 10</span></div>
      <AnimeWaves id="jinbe-wave" className="jinbe-wave" layerClassName="jinbe-wave-layer" />
    </section>
  )
}
