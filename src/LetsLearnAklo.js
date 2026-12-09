'use strict'

function dN(n) {
  return Math.floor(Math.random() * n) + 1
}

function Bond(name, score) {
  return { name, score }
}

const pcBonds = {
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
}

const CURRENT_SANITY = Object.freeze({
  justin: 23,
  conrad: 30,
})

const AKLO_SKILL = Object.freeze({
  justin: 2,
  conrad: 14,
})

const FULL_PC_NAMES = Object.freeze({
  justin: 'Justin Nigel Time',
  conrad: 'Conrad Winston Sterling, IV',
})

const YEARS_LEFT = 2015 - 1999
const SEPT = 8 // 0 based
const TOTAL_MONTHS = YEARS_LEFT * 12 + SEPT

export { dN, pcBonds, CURRENT_SANITY, TOTAL_MONTHS, AKLO_SKILL, FULL_PC_NAMES }
