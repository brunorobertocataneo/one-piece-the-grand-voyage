'use client'

import { useLayoutEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function MerryScene() {
  const [imageStatus, setImageStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const section = useRef<HTMLElement>(null)
  const ship = useRef<HTMLDivElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)
  const ocean = useRef<HTMLDivElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(ship.current, { xPercent: 110, y: 45, rotation: 6, opacity: 0 })
        gsap.set(story.current, { opacity: 0, y: 24 })
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: section.current, start: 'top top', end: '+=180%', pin: true, scrub: true, invalidateOnRefresh: true },
        })
        timeline.to(opening.current, { opacity: 0, duration: .2 }, .08)
          .to(ship.current, { xPercent: 0, y: 0, rotation: 0, opacity: 1, duration: .64, ease: 'power1.out' }, .12)
          .to(ocean.current, { x: 65, duration: 1, ease: 'none' }, 0)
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
      <div className="merry-ocean" ref={ocean} aria-hidden="true"><i /><i /><i /></div>
      <div className="merry-art" ref={ship}>
        {imageStatus !== 'error' && <img src={`${process.env.NEXT_PUBLIC_BASE_PATH || ''}/images/going-merry.webp`} alt="Going Merry, o primeiro navio dos Chapéus de Palha" onLoad={() => setImageStatus('ready')} onError={() => setImageStatus('error')} style={{ position: 'absolute', inset: 0, margin: 'auto', width: '100%', height: '100%', objectFit: 'contain', visibility: imageStatus === 'ready' ? 'visible' : 'hidden', filter: 'drop-shadow(0 16px 20px #0008)' }} />}
        <svg style={{ visibility: imageStatus === 'ready' ? 'hidden' : 'visible' }} viewBox="0 0 960 550" role="img" aria-label="Ilustração do Going Merry, navio de madeira com proa de carneiro e vela dos Chapéus de Palha">
          <defs>
            <linearGradient id="merry-wood" x2=".2" y2="1"><stop stopColor="#d39b53"/><stop offset=".48" stopColor="#97502d"/><stop offset="1" stopColor="#48261d"/></linearGradient>
            <linearGradient id="merry-sail" x2="1" y2=".8"><stop stopColor="#fff8dc"/><stop offset="1" stopColor="#c8ad7d"/></linearGradient>
            <linearGradient id="merry-sheep" x2="1" y2="1"><stop stopColor="#fff9e5"/><stop offset="1" stopColor="#c7b498"/></linearGradient>
          </defs>
          <g stroke="#32251e" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
            <path d="M167 333L193 261 313 258 342 335Z" fill="#ab713b"/>
            <path d="M183 267L252 225 323 267Z" fill="#a64033"/>
            <rect x="223" y="280" width="33" height="34" rx="6" fill="#557d82"/>
            <path d="M423 364L435 57 449 57 465 364Z" fill="#89512f"/>
            <path d="M260 104Q440 73 636 111" fill="none" stroke="#875333" strokeWidth="14"/>
            <path d="M275 106Q236 215 268 314Q442 283 609 313Q641 213 621 109Q444 135 275 106Z" fill="url(#merry-sail)"/>
            <path d="M285 124Q258 215 282 290M608 128Q628 214 599 291" stroke="#b59a70" fill="none" strokeWidth="3"/>
            <path d="M439 57V23Q477 36 515 24L504 64Q466 75 439 57Z" fill="#171b1c"/>
            <path d="M470 37L494 54M494 37L470 54" stroke="#eee2be" strokeWidth="3"/>
            <circle cx="482" cy="45" r="7" fill="#eee2be" strokeWidth="1"/>
            <g transform="translate(445 214)">
              <path d="M-58 -33L54 39M58 -33L-54 39" stroke="#32251e" strokeWidth="13"/>
              <path d="M-58 -33L54 39M58 -33L-54 39" stroke="#fff4d5" strokeWidth="8"/>
              <path d="M-31 8Q-49 -37 0 -44Q49 -37 31 8L22 16V34H-22V16Z" fill="#fff4d5"/>
              <circle cx="-15" cy="-6" r="10" fill="#32251e" stroke="none"/><circle cx="15" cy="-6" r="10" fill="#32251e" stroke="none"/>
              <path d="M0 6L-5 14H5Z" fill="#32251e" stroke="none"/>
              <path d="M-29 -25Q-25 -59 0 -59Q26 -59 30 -25Z" fill="#e7b64e"/>
              <path d="M-30 -34H30V-26H-30Z" fill="#b63b32" strokeWidth="2"/>
              <ellipse cy="-24" rx="44" ry="7" fill="#e7b64e"/>
              <path d="M-13 23V33M0 23V33M13 23V33" strokeWidth="2"/>
            </g>
            <path d="M236 333L248 165M248 165L427 65M637 335L451 67" fill="none" stroke="#a88a5d" strokeWidth="3"/>
            <path d="M116 335Q340 374 687 326L766 310Q743 414 650 455Q450 501 237 456Q150 430 116 335Z" fill="url(#merry-wood)"/>
            <path d="M123 348Q420 397 745 335L731 363Q424 428 143 377Z" fill="#e9be72"/>
            <path d="M175 412Q439 479 689 404M213 444Q434 491 651 438" fill="none" stroke="#643923" strokeWidth="4"/>
            {Array.from({length: 6}, (_, i) => <circle key={i} cx={250+i*70} cy={399 + Math.sin(i*.6)*12} r="12" fill="#233b3d" stroke="#e0b469" strokeWidth="4"/>)}
            <path d="M680 341Q710 270 745 259L772 290 746 350Z" fill="#a77548"/>
            <path d="M709 288Q700 236 730 210Q762 186 800 210Q839 220 840 260Q842 294 804 307Q763 321 732 299Z" fill="url(#merry-sheep)"/>
            <path d="M731 218Q702 182 679 210Q661 235 686 251Q710 263 723 241Q729 224 709 222Q698 222 700 234" fill="#d5b07a" strokeWidth="6"/>
            <path d="M815 216Q834 188 853 211Q868 234 845 248L834 239" fill="#d5b07a"/>
            <ellipse cx="789" cy="253" rx="7" ry="11" fill="#32251e" stroke="none"/>
            <ellipse cx="831" cy="250" rx="5" ry="9" fill="#32251e" stroke="none"/>
            <path d="M795 276Q809 286 824 273M811 264L817 268" fill="none" strokeWidth="3"/>
            <path d="M111 464Q180 479 249 465T387 465T525 465T663 465T801 465" fill="none" stroke="#8bd2d6" strokeOpacity=".8" strokeWidth="5"/>
          </g>
        </svg>
      </div>
      <div className="merry-story" ref={story}>
        <div className="story-heading"><span className="story-label">INTERLÚDIO <span>／</span> NOSSO PRIMEIRO LAR</span><h2 id="merry-title">GOING<br /><em>MERRY</em></h2></div>
        <div className="story-copy"><span className="story-quote">MAIS DO QUE UM NAVIO.</span><p>Presente de Kaya na Vila Syrup, o Going Merry levou os Chapéus de Palha do East Blue à Grand Line. Entre tempestades, batalhas e sonhos, tornou-se parte da tripulação — a primeira casa de todos no mar.</p><span className="story-end">TODO GRANDE VIAJANTE PRECISA DE UM LAR <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O NAVIO QUE NOS LEVOU A SONHAR</span><span>EAST BLUE → GRAND LINE</span></div>
    </section>
  )
}
