import {
  DM_Serif_Display,
  Lora,
  Caveat,
  JetBrains_Mono,
} from 'next/font/google'

export const dmSerifDisplay = DM_Serif_Display({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
})

export const lora = Lora({
  subsets: ['latin'],
  variable: '--font-body',
  display: 'swap',
  weight: ['400', '500', '600'],
})

export const caveat = Caveat({
  subsets: ['latin'],
  variable: '--font-hand',
  display: 'swap',
  weight: ['500', '600'],
})

export const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
  weight: ['400', '500'],
})

export const fontVariables = [
  dmSerifDisplay.variable,
  lora.variable,
  caveat.variable,
  jetbrainsMono.variable,
].join(' ')
