import { ArrowDown } from 'lucide-react'

// Ordem em que cada um sobe a bordo, como no anime.
const crew = [
  { id: 'luffy', name: 'Luffy' },
  { id: 'zoro', name: 'Zoro' },
  { id: 'nami', name: 'Nami' },
  { id: 'usopp', name: 'Usopp' },
  { id: 'sanji', name: 'Sanji' },
  { id: 'chopper', name: 'Chopper' },
  { id: 'robin', name: 'Robin' },
  { id: 'franky', name: 'Franky' },
  { id: 'brook', name: 'Brook' },
  { id: 'jinbe', name: 'Jinbe' },
]

export function Hero() {
  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-image" aria-hidden="true" />
      <div className="hero-shade" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="The Grand Voyage, início">
          <span className="brand-mark">GV<span>.</span></span>
          <span className="brand-name">The Grand<br />Voyage</span>
        </a>
        <span className="header-note">Uma viagem pelo mundo de One Piece</span>
      </header>
      <div className="hero-content">
        <h1 id="hero-title">The Grand<br />Voyage</h1>
        <p className="hero-description">Como dez sonhadores viraram a tripulação do Chapéu de Palha, contado na ordem em que cada um subiu a bordo.</p>
        <a className="hero-cta" href="#luffy"><span>Começar pelo Luffy</span><ArrowDown size={18} aria-hidden="true" /></a>
      </div>
      <nav className="crew-route" aria-label="A tripulação, em ordem de chegada">
        <ol>
          {crew.map((member, index) => (
            <li key={member.id}><a href={`#${member.id}`}><span className="crew-step">{index + 1}</span>{member.name}</a></li>
          ))}
        </ol>
      </nav>
    </section>
  )
}
