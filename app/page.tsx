import { Hero } from '@/components/hero'
import { LuffyScene } from '@/components/luffy-scene'
import { ZoroScene } from '@/components/zoro-scene'
import { NamiScene } from '@/components/nami-scene'
import { UsoppScene } from '@/components/usopp-scene'
import { MerryScene, SunnyScene } from '@/components/ship-scene'
import { SanjiScene } from '@/components/sanji-scene'
import { ChopperScene } from '@/components/chopper-scene'
import { RobinScene } from '@/components/robin-scene'
import { FrankyScene } from '@/components/franky-scene'
import { BrookScene } from '@/components/brook-scene'
import { JinbeScene } from '@/components/jinbe-scene'

export default function Page() {
  return <main><Hero /><LuffyScene /><ZoroScene /><NamiScene /><UsoppScene /><MerryScene /><SanjiScene /><ChopperScene /><RobinScene /><FrankyScene /><SunnyScene /><BrookScene /><JinbeScene /><footer className="voyage-finale"><span>THE GRAND VOYAGE</span><p>A JORNADA CONTINUA.</p><a href="#inicio">VOLTAR AO INÍCIO ↑</a></footer></main>
}
