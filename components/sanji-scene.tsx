'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function SanjiScene() {
  const section = useRef<HTMLElement>(null)
  const portrait = useRef<HTMLDivElement>(null)
  const flames = useRef<HTMLDivElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(portrait.current, { opacity: 0, clipPath: 'inset(0 100% 0 0)' })
        gsap.set(flames.current, { opacity: 0, scale: 0.85 })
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
          .to(portrait.current, { opacity: 1, clipPath: 'inset(0 0 0 0)', duration: 0.5, ease: 'none' }, 0.18)
          .to(flames.current, { opacity: 1, scale: 1, duration: 0.35, ease: 'none' }, 0.42)
          .to(story.current, { opacity: 1, y: 0, duration: 0.25, ease: 'none' }, 0.75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="sanji-section" id="sanji" ref={section} aria-labelledby="sanji-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>BARATIE <span className="scene-cross">✦</span> CAPÍTULO 05</span></div>
      <div className="scene-opening sanji-opening" ref={opening}><span>O COZINHEIRO</span><p>Um sonho que arde.<br />Um mar por descobrir.</p></div>
      <div className="sanji-art">
        <div className="sanji-portrait" ref={portrait}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-Mj7louWF1bJKiCkU7wO2LoeGGx4SuF.png" alt="Sanji, de terno preto, executa um chute no ar" /></div>
        <div className="sanji-flames" ref={flames} aria-hidden="true"><img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/sanji-flames.png`} alt="" /></div>
      </div>
      <div className="sanji-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 05 <span>／</span> O COZINHEIRO</span><h2 id="sanji-title"><em>SANJI</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE ENCONTRAR O ALL BLUE</span><p>No restaurante flutuante Baratie, a tripulação encontra Sanji, um cozinheiro de coração generoso e chutes poderosos. Seu sonho é descobrir o All Blue, o mar lendário onde os peixes de todos os oceanos se encontram.</p><span className="story-end">UM SONHO QUE NUNCA SE APAGA <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM COZINHEIRO</span><span>05 / 10</span></div>
    </section>
  )
}
