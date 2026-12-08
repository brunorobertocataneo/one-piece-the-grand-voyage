'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import type { CSSProperties } from 'react'

gsap.registerPlugin(ScrollTrigger)

const petals = Array.from({ length: 25 }, (_, index) => ({
  left: `${(index * 43 + 5) % 100}%`,
  size: `${6 + (index % 4) * 2}px`,
  duration: `${8 + (index % 5)}s`,
  delay: `${-(index * 1.7) % 12}s`,
}))
const angles = [-94, 94, -70, 70, -46, 46]

export function RobinScene() {
  const section = useRef<HTMLElement>(null)
  const fan = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        const arms = gsap.utils.toArray<HTMLElement>('.robin-arm', fan.current)
        gsap.set(arms, {
          opacity: 0,
          rotation: (index) => angles[index],
          scaleY: 0.65,
        })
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
        for (let pair = 0; pair < 3; pair++) {
          const start = 0.12 + pair * 0.19
          timeline.to(arms.slice(pair * 2, pair * 2 + 2), {
            opacity: 1,
            scaleY: 1,
            duration: 0.3,
            ease: 'none',
          }, start)
        }
        timeline.to({}, { duration: 0.2 })
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="robin-section" id="robin" ref={section} aria-labelledby="robin-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>ALABASTA <span className="scene-cross">✦</span> CAPÍTULO 07</span></div>
      <div className="robin-petals" aria-hidden="true">
        {petals.map((petal, index) => <span key={index} style={{ '--petal-left': petal.left, '--petal-size': petal.size, '--petal-duration': petal.duration, '--petal-delay': petal.delay } as CSSProperties} />)}
      </div>
      <div className="robin-art">
        <div className="robin-fan" ref={fan} aria-hidden="true">
          {angles.map((angle) => <div className="robin-arm-anchor" key={angle}><div className="robin-arm" style={{ '--angle': `${angle}deg` } as CSSProperties}><img className={angle < 0 ? 'robin-arm-mirrored' : undefined} src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/robin-arm.png`} alt="" /></div></div>)}
        </div>
        <img className="robin-portrait" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-sZDCS3GHy4wTcogJZjrqnN2Ubug0cR.png" alt="Nico Robin de chapéu e casaco branco" />
      </div>
      <div className="robin-story">
        <div className="story-heading"><span className="story-label">CAPÍTULO 07 <span>／</span> A ARQUEÓLOGA</span><h2 id="robin-title"><em>NICO ROBIN</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE DESCOBRIR A VERDADEIRA HISTÓRIA</span><p>Arqueóloga e sobrevivente de Ohara, Nico Robin carrega o desejo de desvendar os mistérios do século perdido. Com o poder da Hana Hana no Mi, ela faz florescer braços e mãos onde quiser.</p><span className="story-end">A HISTÓRIA AINDA ESPERA PARA SER REVELADA <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O SONHO DE UMA ARQUEÓLOGA</span><span>07 / 10</span></div>
    </section>
  )
}
