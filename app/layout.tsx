import type { Metadata, Viewport } from 'next'
import { Bebas_Neue, Geist } from 'next/font/google'
import './globals.css'

const display = Bebas_Neue({ subsets: ['latin'], weight: '400', variable: '--font-display' })
const sans = Geist({ subsets: ['latin'], variable: '--font-geist' })

export const metadata: Metadata = {
  title: 'The Grand Voyage | Uma jornada por One Piece',
  description: 'Uma jornada pelos mares e pela história da tripulação dos Chapéus de Palha.',
}

export const viewport: Viewport = { themeColor: '#07161b', colorScheme: 'dark' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className="bg-background"><body className={`${display.variable} ${sans.variable} font-sans antialiased`}>{children}</body></html>
}
