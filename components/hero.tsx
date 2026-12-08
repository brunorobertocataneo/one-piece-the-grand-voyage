import { ArrowDown, ArrowUpRight } from 'lucide-react'

export function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="The Grand Voyage, início">
          <span className="brand-mark">GV<span>.</span></span>
          <span className="brand-name">THE GRAND<br />VOYAGE</span>
        </a>
        <div className="header-right"><span>UMA HISTÓRIA SOBRE LIBERDADE</span><span className="header-divider" /><span>ONE PIECE</span></div>
      </header>
      <div className="hero-content" id="inicio">
        <div className="eyebrow"><span className="eyebrow-line" /> UMA AVENTURA PELOS MARES</div>
        <p className="hero-kicker">O MAR ESTÁ CHAMANDO.</p>
        <h1 id="hero-title">THE GRAND<br /><span>VOYAGE</span><span className="title-dot">.</span></h1>
        <p className="hero-description">Uma tripulação. Mil sonhos. Uma jornada até o fim do mundo.</p>
        <a className="hero-cta" href="#luffy"><span>COMEÇAR A JORNADA</span><ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
      <div className="hero-bottom">
        <div className="scroll-hint"><span className="scroll-icon"><ArrowDown size={16} aria-hidden="true" /></span><span>ROLE PARA EXPLORAR</span></div>
        <div className="hero-note"><span>EAST BLUE</span><span>ONDE TUDO COMEÇA</span></div>
      </div>
    </section>
  )
}
