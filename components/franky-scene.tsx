'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CSSProperties } from 'react'

gsap.registerPlugin(ScrollTrigger)

export function FrankyScene() {
  const section = useRef<HTMLElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const portrait = useRef<HTMLDivElement>(null)
  const title = useRef<HTMLDivElement>(null)
  const burst = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const rays = gsap.utils.toArray<HTMLElement>('.franky-ray', burst.current)
        const ring = gsap.utils.toArray<HTMLElement>('.franky-ring', burst.current)
        gsap.set(portrait.current, { yPercent: 115 })
        gsap.set(title.current, { opacity: 0, scale: 0.85 })
        gsap.set(rays, { opacity: 0, scaleX: 0 })
        gsap.set(ring, { opacity: 0, scale: 0.2 })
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
          .to(portrait.current, { yPercent: 0, duration: 0.5, ease: 'none' }, 0)
          .to(title.current, { opacity: 1, scale: 1, duration: 0.14, ease: 'power1.out' }, 0.51)
          .to(rays, { opacity: 1, scaleX: 1, duration: 0.08, ease: 'power2.out' }, 0.52)
          .to(rays, { opacity: 0, duration: 0.18, ease: 'none' }, 0.62)
          .to(ring, { opacity: 0.9, scale: 2, duration: 0.1, ease: 'power2.out' }, 0.52)
          .to(ring, { opacity: 0, scale: 5, duration: 0.2, ease: 'none' }, 0.62)
          .to(stage.current, { x: 5, duration: 0.025, repeat: 5, yoyo: true, ease: 'none' }, 0.53)
          .set(stage.current, { x: 0 }, 0.68)
          .to({}, { duration: 0.3 })
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="franky-section" id="franky" ref={section} aria-labelledby="franky-title">
      <div className="franky-stage" ref={stage}>
        <div className="franky-background" aria-hidden="true" />
        <div className="franky-shade" aria-hidden="true" />
        <div className="scene-top"><span>THE GRAND VOYAGE</span><span>WATER SEVEN <span className="scene-cross">✦</span> CAPÍTULO 08</span></div>
        <div className="franky-super" ref={title} aria-hidden="true">SUPER!</div>
        <div className="franky-burst" ref={burst} aria-hidden="true">
          <span className="franky-ring" />
          {Array.from({ length: 12 }, (_, index) => <span className="franky-ray" key={index} style={{ '--ray-angle': `${index * 30}deg` } as CSSProperties} />)}
        </div>
        <div className="franky-art" ref={portrait}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-ClhgLeVwF2yf2eeKilsV4FDRfh0lfq.png" alt="Franky, o ciborgue, levantando seus grandes braços mecânicos" /></div>
        <div className="franky-story">
          <div className="story-heading"><span className="story-label">CAPÍTULO 08 <span>／</span> O CARPINTEIRO</span><h2 id="franky-title"><em>FRANKY</em></h2></div>
          <div className="story-copy"><span className="story-quote">O SONHO DE CONSTRUIR UM NAVIO DOS SONHOS</span><p>Em Water Seven, o ciborgue Franky transforma força e engenhosidade em arte. Seu sonho é ver o navio que construiu cruzar todos os mares.</p><span className="story-end">CONSTRUÍDO PARA IR ATÉ O FIM DO MUNDO <span>↗</span></span></div>
        </div>
        <div className="scene-bottom"><span>O SONHO DE UM CARPINTEIRO</span><span>08 / 10</span></div>
      </div>
    </section>
  )
}
