'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function LuffyScene() {
  const section = useRef<HTMLElement>(null)
  const figure = useRef<HTMLImageElement>(null)
  const story = useRef<HTMLDivElement>(null)
  const opening = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(figure.current, { y: () => window.innerHeight + (figure.current?.offsetHeight ?? 0) })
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
        timeline.to(figure.current, { y: 0, duration: 0.72, ease: 'none' }, 0)
          .to(opening.current, { opacity: 0, duration: 0.2, ease: 'none' }, 0.32)
          .to(story.current, { opacity: 1, y: 0, duration: 0.25, ease: 'none' }, 0.75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="luffy-section" id="luffy" ref={section} aria-labelledby="luffy-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>EAST BLUE <span className="scene-cross">✦</span> CAPÍTULO 01</span></div>
      <div className="scene-opening" ref={opening}><span>O COMEÇO DE UMA LENDA</span><p>Todo grande sonho<br />começa em algum lugar.</p></div>
      <img ref={figure} className="luffy-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-s0oKDfk3jis7ivT1nqT2PRuRF4n9kX.png" alt="Luffy emerge de um barril com os braços erguidos e estilhaços de madeira ao redor" />
      <div className="luffy-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 01 <span>／</span> O CAPITÃO</span><h2 id="luffy-title">MONKEY D.<br /><em>LUFFY</em></h2></div>
        <div className="story-copy"><span className="story-quote">“EU VOU SER O REI DOS PIRATAS!”</span><p>De um pequeno barril no East Blue nasce uma aventura impossível. Com um chapéu de palha, um sorriso e um sonho imenso, Luffy parte em busca do One Piece — e de amigos para compartilhar o caminho.</p><span className="story-end">A AVENTURA ESTÁ SÓ COMEÇANDO <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM PIRATA</span><span>01 / 10</span></div>
    </section>
  )
}
