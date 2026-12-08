'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimeWaves } from '@/components/anime-waves'

gsap.registerPlugin(ScrollTrigger)

const MERRY_SEA = [['#2c6f80', '#0b2a36'], ['#3a93a8', '#0e3a4a'], ['#5cc3d6', '#13506a']]

export function MerryScene() {
  const section = useRef<HTMLElement>(null)
  const ship = useRef<HTMLDivElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(ship.current, { xPercent: 110, y: 45, rotation: 6, opacity: 0 })
        gsap.set(story.current, { opacity: 0, y: 24 })
        gsap.set('.merry-wave-layer', { xPercent: (i) => [-1.5, -3, -4][i] })
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section.current, start: 'top top', end: '+=180%', pin: true, scrub: true, invalidateOnRefresh: true },
        })
        timeline.to(opening.current, { opacity: 0, duration: .2 }, .08)
          .to(ship.current, { xPercent: 0, y: 0, rotation: 0, opacity: 1, duration: .64, ease: 'power1.out' }, .12)
          // Waves drift against the ship's heading, nearer layers faster, for depth.
          .to('.merry-wave-layer', { xPercent: (i) => [1.5, 3, 4][i], y: (i) => [-6, -12, -18][i], duration: 1, ease: 'none' }, 0)
          .to(story.current, { opacity: 1, y: 0, duration: .25, ease: 'none' }, .75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="merry-section" id="going-merry" ref={section} aria-labelledby="merry-title">
      <div className="merry-sky" aria-hidden="true" />
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>VILA SYRUP <span className="scene-cross">✦</span> INTERLÚDIO</span></div>
      <div className="scene-opening merry-opening" ref={opening}><span>O PRIMEIRO NAVIO</span><p>Uma casa.<br />Um mar de possibilidades.</p></div>
      <AnimeWaves id="merry-wave" className="merry-waves" layerClassName="merry-wave-layer" colors={MERRY_SEA} />
      <div className="merry-art" ref={ship}>
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/going-merry.png`} alt="Going Merry, o primeiro navio dos Chapéus de Palha, com proa de carneiro e vela da tripulação" />
      </div>
      <div className="merry-story" ref={story}>
        <div className="story-heading"><span className="story-label">INTERLÚDIO <span>／</span> NOSSO PRIMEIRO LAR</span><h2 id="merry-title">GOING<br /><em>MERRY</em></h2></div>
        <div className="story-copy"><span className="story-quote">MAIS DO QUE UM NAVIO.</span><p>Presente de Kaya na Vila Syrup, o Going Merry levou os Chapéus de Palha do East Blue à Grand Line. Entre tempestades, batalhas e sonhos, tornou-se parte da tripulação — a primeira casa de todos no mar.</p><span className="story-end">TODO GRANDE VIAJANTE PRECISA DE UM LAR <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O NAVIO QUE NOS LEVOU A SONHAR</span><span>EAST BLUE → GRAND LINE</span></div>
    </section>
  )
}
