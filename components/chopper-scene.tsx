'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CSSProperties } from 'react'

gsap.registerPlugin(ScrollTrigger)

const snowflakes = Array.from({ length: 32 }, (_, index) => ({
  left: `${(index * 37 + 7) % 100}%`,
  size: `${2 + (index % 3)}px`,
  duration: `${7 + (index % 6)}s`,
  delay: `${-(index * 1.3) % 12}s`,
}))

export function ChopperScene() {
  const section = useRef<HTMLElement>(null)
  const base = useRef<HTMLDivElement>(null)
  const heavy = useRef<HTMLDivElement>(null)
  const burst = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const particles = gsap.utils.toArray<HTMLElement>('.chopper-burst-particle', burst.current)
        gsap.set(heavy.current, { opacity: 0, scale: 0.86 })
        gsap.set(particles, { opacity: 0, x: 0, y: 0, scale: 0.3 })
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
          .to(base.current, { opacity: 0, scale: 0.9, duration: 0.14, ease: 'none' }, 0.38)
          .to(heavy.current, { opacity: 1, scale: 1, duration: 0.18, ease: 'none' }, 0.44)
          .to(particles, {
            opacity: 1,
            scale: 1,
            x: (index) => Math.cos((index / particles.length) * Math.PI * 2) * (90 + (index % 4) * 30),
            y: (index) => Math.sin((index / particles.length) * Math.PI * 2) * (70 + (index % 4) * 24),
            duration: 0.18,
            ease: 'power1.out',
          }, 0.36)
          .to(particles, { opacity: 0, duration: 0.15, ease: 'none' }, 0.53)
          .to({}, { duration: 0.32 })
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="chopper-section" id="chopper" ref={section} aria-labelledby="chopper-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>ILHA DRUM <span className="scene-cross">✦</span> CAPÍTULO 06</span></div>
      <div className="chopper-snow" aria-hidden="true">
        {snowflakes.map((flake, index) => <span key={index} style={{ '--snow-left': flake.left, '--snow-size': flake.size, '--snow-duration': flake.duration, '--snow-delay': flake.delay } as CSSProperties} />)}
      </div>
      <div className="chopper-art" role="img" aria-label="Chopper, a rena médica de chapéu rosa, transforma-se em sua forma musculosa Heavy Point">
        <div className="chopper-base" ref={base}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-frrJfIh2th6gJKy5kdl1dmw6XdHR3o.png" alt="" /></div>
        <div className="chopper-heavy" ref={heavy}><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-lQVAa7MWdPriiBxvTjDn6otKXVJsxC.png" alt="" /></div>
        <div className="chopper-burst" ref={burst} aria-hidden="true">{Array.from({ length: 24 }, (_, index) => <span className="chopper-burst-particle" key={index} />)}</div>
      </div>
      <div className="chopper-story">
        <div className="story-heading"><span className="story-label">CAPÍTULO 06 <span>／</span> O MÉDICO</span><h2 id="chopper-title"><em>CHOPPER</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE CURAR TODAS AS DOENÇAS</span><p>Na nevada Ilha Drum, a tripulação conhece Tony Tony Chopper, uma rena capaz de se transformar e um médico com um grande coração. Seu sonho é se tornar um médico capaz de curar qualquer doença.</p><span className="story-end">UM CORAÇÃO MAIOR QUE QUALQUER INVERNO <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UM MÉDICO</span><span>06 / 10</span></div>
    </section>
  )
}
