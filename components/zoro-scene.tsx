'use client'

import { useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function ZoroScene() {
  const section = useRef<HTMLElement>(null)
  const image = useRef<HTMLImageElement>(null)
  const opening = useRef<HTMLDivElement>(null)
  const story = useRef<HTMLDivElement>(null)
  const slashOne = useRef<HTMLSpanElement>(null)
  const slashTwo = useRef<HTMLSpanElement>(null)

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const media = gsap.matchMedia()
      media.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.set(image.current, { clipPath: 'inset(0 100% 0 0)', opacity: 0 })
        gsap.set(story.current, { opacity: 0, y: 25 })
        gsap.set([slashOne.current, slashTwo.current], { scaleX: 0, opacity: 0 })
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
          .to(opening.current, { opacity: 0, duration: 0.18, ease: 'none' }, 0.05)
          .to(slashOne.current, { scaleX: 1, opacity: 1, duration: 0.16, ease: 'none' }, 0.12)
          .to(image.current, { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.42, ease: 'none' }, 0.17)
          .to(slashOne.current, { opacity: 0, duration: 0.16, ease: 'none' }, 0.28)
          .to(slashTwo.current, { scaleX: 1, opacity: 1, duration: 0.16, ease: 'none' }, 0.32)
          .to(slashTwo.current, { opacity: 0, duration: 0.16, ease: 'none' }, 0.48)
          .to(story.current, { opacity: 1, y: 0, duration: 0.25, ease: 'none' }, 0.7)
        return () => timeline.scrollTrigger?.kill()
      })
      return () => media.revert()
    }, section)
    return () => context.revert()
  }, [])

  return (
    <section className="zoro-section" id="zoro" ref={section} aria-labelledby="zoro-title">
      <div className="scene-top"><span>THE GRAND VOYAGE</span><span>SHELLS TOWN <span className="scene-cross">✦</span> CAPÍTULO 02</span></div>
      <div className="scene-opening zoro-opening" ref={opening}><span>O PRIMEIRO COMPANHEIRO</span><p>Três espadas.<br />Uma promessa.</p></div>
      <img ref={image} className="zoro-image" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-jHz9GV4hFka3sucd4FAZnMHLkpHtCh.png" alt="Zoro empunha suas três espadas cercado por marinheiros" />
      <div className="zoro-slashes" aria-hidden="true"><span ref={slashOne} className="zoro-slash zoro-slash-one" /><span ref={slashTwo} className="zoro-slash zoro-slash-two" /></div>
      <div className="zoro-story" ref={story}>
        <div className="story-heading"><span className="story-label">CAPÍTULO 02 <span>／</span> O ESPADACHIM</span><h2 id="zoro-title">RORONOA<br /><em>ZORO</em></h2></div>
        <div className="story-copy"><span className="story-quote">O SONHO DE SER O MAIOR ESPADACHIM DO MUNDO</span><p>Em Shells Town, Luffy encontra um espadachim preso pela Marinha. Depois de recuperarem suas espadas e enfrentarem o Capitão Morgan, Zoro aceita embarcar como o primeiro companheiro do futuro Rei dos Piratas.</p><span className="story-end">UMA PROMESSA QUE ATRAVESSA OS MARES <span>↗</span></span></div>
      </div>
      <div className="scene-bottom"><span>O CAMINHO DO ESPADACHIM</span><span>02 / 10</span></div>
    </section>
  )
}
