'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

// Anime-style breaking wave: a row of crests whose lips roll forward and hook back in.
function crest(n: number, y0: number, h: number, phase: number) {
  const w = 1600 / n
  let d = `M0 ${y0}`
  for (let i = 0; i < n; i++) {
    const x = i * w
    const hh = h * (0.8 + 0.4 * Math.abs(Math.sin(i * 1.7 + phase)))
    const p = (a: number, b: number) => `${(x + a * w).toFixed(1)} ${(y0 - b * hh).toFixed(1)}`
    d += ` C${p(0.3, 0)} ${p(0.45, 1)} ${p(0.72, 1)} C${p(0.92, 1)} ${p(0.98, 0.62)} ${p(0.86, 0.5)}`
    d += ` C${p(0.78, 0.44)} ${p(0.74, 0.62)} ${p(0.8, 0.66)} C${p(0.86, 0.4)} ${p(0.92, 0.08)} ${p(1, 0)}`
  }
  return `${d} V1000 H0 Z`
}

const WAVES = [
  { d: crest(5, 170, 120, 0.6), top: '#2f9fc4', bottom: '#0b3f5c' },
  { d: crest(4, 190, 150, 2.1), top: '#3fc0e0', bottom: '#0f5578' },
  { d: crest(3, 210, 190, 1.2), top: '#6fdcf0', bottom: '#12699a' },
]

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
      <div className="jinbe-wave" aria-hidden="true">
        {WAVES.map((wave, i) => (
          <svg key={i} className="jinbe-wave-layer" viewBox="0 0 1600 1000" preserveAspectRatio="none">
            <defs>
              <linearGradient id={`jinbe-wave-${i}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0.05" stopColor={wave.top} />
                <stop offset="0.5" stopColor={wave.bottom} />
              </linearGradient>
            </defs>
            <path d={wave.d} fill={`url(#jinbe-wave-${i})`} />
            <path d={wave.d} className="jinbe-wave-shine" transform="translate(0 26)" />
            <path d={wave.d} className="jinbe-wave-foam" />
          </svg>
        ))}
      </div>
    </section>
  )
}
