'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function NamiScene() {
  const section = useRef<HTMLElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(image.current, { opacity: 0, clipPath: 'inset(0 0 0 100%)' })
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
          .to(image.current, { opacity: 1, clipPath: 'inset(0 0 0 0%)', duration: 0.55, ease: 'none' }, 0.18)
          .to(story.current, { opacity: 1, y: 0, duration: 0.25, ease: 'none' }, 0.75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="nami-section" id="nami" ref={section} aria-labelledby="nami-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>ORANGE TOWN <span className="scene-cross">✦</span> CAPÍTULO 03</span></div>
      <div className="scene-opening nami-opening" ref={opening}><span>A NAVEGADORA</span><p>Um mundo inteiro.<br />Um mapa por desenhar.</p></div>
      <img ref={image} className="nami-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-RVV8zZbzOLVxkp9yrRmBfphALoWcdk.png" alt="Nami segura um bastão de madeira, pronta para a aventura" />
      <div className="nami-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 03 <span>／</span> A NAVEGADORA</span><h2 id="nami-title"><em>NAMI</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE DESENHAR UM MAPA DO MUNDO</span><p>Em Orange Town, os caminhos de Luffy e Zoro se cruzam com os de Nami, uma habilidosa navegadora que rouba piratas. Entre mapas, tesouros e uma aliança improvável, começa uma nova parte da jornada.</p><span className="story-end">O HORIZONTE É SÓ O COMEÇO <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UMA NAVEGADORA</span><span>03 / 10</span></div>
    </section>
  )
}
