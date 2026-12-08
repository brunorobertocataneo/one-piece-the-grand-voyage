'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { AnimeWaves } from '@/components/anime-waves'

gsap.registerPlugin(ScrollTrigger)

type Ship = {
  id: string; place: string; opening: [string, string, string]; image: string; alt: string
  label: string; title: [string, string]; quote: string; story: string; end: string; footer: [string, string]; sea: string[][]
}

function ShipScene({ ship: s }: { ship: Ship }) {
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
        gsap.set('.ship-wave-layer', { xPercent: (i) => [-1.5, -3, -4][i] })
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section.current, start: 'top top', end: '+=180%', pin: true, scrub: true, invalidateOnRefresh: true },
        })
        timeline.to(opening.current, { opacity: 0, duration: .2 }, .08)
          .to(ship.current, { xPercent: 0, y: 0, rotation: 0, opacity: 1, duration: .64, ease: 'power1.out' }, .12)
          // Waves drift against the ship's heading, nearer layers faster, for depth.
          .to('.ship-wave-layer', { xPercent: (i) => [1.5, 3, 4][i], y: (i) => [-6, -12, -18][i], duration: 1, ease: 'none' }, 0)
          .to(story.current, { opacity: 1, y: 0, duration: .25, ease: 'none' }, .75)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="ship-section" id={s.id} ref={section} aria-labelledby={`${s.id}-title`}>
      <div className="ship-sky" aria-hidden="true" />
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>{s.place} <span className="scene-cross">✦</span> INTERLÚDIO</span></div>
      <div className="scene-opening ship-opening" ref={opening}><span>{s.opening[0]}</span><p>{s.opening[1]}<br />{s.opening[2]}</p></div>
      <AnimeWaves id={`${s.id}-wave`} className="ship-waves" layerClassName="ship-wave-layer" colors={s.sea} />
      <div className="ship-art" ref={ship}>
        <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/${s.image}`} alt={s.alt} />
      </div>
      <div className="ship-story" ref={story}>
        <div className="story-heading"><span className="story-label">INTERLÚDIO <span>／</span> {s.label}</span><h2 id={`${s.id}-title`}>{s.title[0]}<br /><em>{s.title[1]}</em></h2></div>
        <div className="story-copy"><span className="story-quote">{s.quote}</span><p>{s.story}</p><span className="story-end">{s.end} <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>{s.footer[0]}</span><span>{s.footer[1]}</span></div>
    </section>
  )
}

export const MerryScene = () => <ShipScene ship={{
  id: 'going-merry', place: 'VILA SYRUP', opening: ['O PRIMEIRO NAVIO', 'Uma casa.', 'Um mar de possibilidades.'],
  image: 'going-merry.png', alt: 'Going Merry, o primeiro navio dos Chapéus de Palha, com proa de carneiro e vela da tripulação',
  label: 'NOSSO PRIMEIRO LAR', title: ['GOING', 'MERRY'], quote: 'MAIS DO QUE UM NAVIO.',
  story: 'Presente de Kaya na Vila Syrup, o Going Merry levou os Chapéus de Palha do East Blue à Grand Line. Entre tempestades, batalhas e sonhos, tornou-se parte da tripulação — a primeira casa de todos no mar.',
  end: 'TODO GRANDE VIAJANTE PRECISA DE UM LAR', footer: ['O NAVIO QUE NOS LEVOU A SONHAR', 'EAST BLUE → GRAND LINE'],
  sea: [['#2c6f80', '#0b2a36'], ['#3a93a8', '#0e3a4a'], ['#5cc3d6', '#13506a']],
}} />

export const SunnyScene = () => <ShipScene ship={{
  id: 'thousand-sunny', place: 'WATER 7', opening: ['UM NOVO NAVIO', 'Um sonho construído', 'com a madeira de Adam.'],
  image: 'thousand-sunny.png', alt: 'Thousand Sunny, o navio atual dos Chapéus de Palha, com proa de leão-sol e vela da tripulação',
  label: 'O NAVIO DOS SONHOS', title: ['THOUSAND', 'SUNNY'], quote: 'FEITO PARA ATRAVESSAR O MUNDO.',
  story: 'Construído por Franky com a lendária madeira de Adam, o Thousand Sunny assumiu o lugar do Going Merry depois de Water 7. Com o Coup de Burst e o Soldier Dock System, é o navio que vai levar os Chapéus de Palha até o fim da Grand Line.',
  end: 'UM SOL QUE NAVEGA PELOS MARES', footer: ['RUMO AO FIM DO MUNDO', 'WATER 7 → NOVO MUNDO'],
  sea: [['#2a7fa0', '#0b2f40'], ['#38a5c8', '#0f4560'], ['#5fd0ea', '#145c80']],
}} />
