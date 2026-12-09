'use strict'

function dN(n: number) {
  return Math.floor(Math.random() * n) + 1
}

interface Bond {
  name: string
  score: number
}

function Bond(name: string, score: number): Bond {
  return { name, score }
}

const PC_BONDS: { [name: string]: Bond[] } = Object.freeze({
  justin: [
    Bond('Chase Foley', 6),
    Bond('Drinking Buddies', 4),
    Bond('Jesse Pratt', 3),
    Bond('Denzel Washington', 6),
    Bond('Arlin Moore', 9),
    Bond('Conrad Winston Sterling, IV', 10),
  ],
  conrad: [
    Bond('Butler', 7),
    Bond('Country Club Friends', 1),
    Bond('Terrisa Sterling', 10),
    Bond('The Absinthe Minded', 13),
    Bond('Justin Time', 7),
  ],
})

const CURRENT_SANITY: { [name: string]: number } = Object.freeze({
  justin: 23,
  conrad: 30,
})

const AKLO_SKILL: { [name: string]: number } = Object.freeze({
  justin: 2,
  conrad: 14,
})

const FULL_PC_NAMES: { [shortName: string]: string } = Object.freeze({
  justin: 'Justin Nigel Time',
  conrad: 'Conrad Winston Sterling, IV',
})

const YEARS_LEFT = 2015 - 1999
const SEPT = 8 // 0 based
const TOTAL_MONTHS = YEARS_LEFT * 12 + SEPT

export { dN, PC_BONDS, CURRENT_SANITY, TOTAL_MONTHS, AKLO_SKILL, FULL_PC_NAMES }
export type { Bond }
