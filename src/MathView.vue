<script setup lang="ts">
import { computed } from 'vue';
import * as AkloJS from '@/LetsLearnAklo.ts';

const props = defineProps<{ name: string }>();
const name = computed(() => AkloJS.FULL_PC_NAMES[props.name] ?? props.name);
const sanity = computed(() => AkloJS.CURRENT_SANITY[props.name] ?? 0);
const bonds = computed(() => AkloJS.PC_BONDS[props.name] ?? []);

const D6_AVG = calcAvgRoll(6);
const D4_AVG = calcAvgRoll(4);

const remainingMonthsAvgNoProj = computed(() => D6_AVG * sanity.value);
const additionalMonthsFromProj = computed(() => avgBondMitigation(bonds.value));
const totalMonthsAvg = computed(() => remainingMonthsAvgNoProj.value + additionalMonthsFromProj.value);

function avgBondMitigation(allBonds: AkloJS.Bond[]) {
  return allBonds.reduce((acc, bond) => acc + Math.max(Math.ceil(bond.score / D4_AVG) - 1, 0), 0);
}

function calcAvgRoll(sides: number) {
  let sum = 0;
  for (let i = 1; i <= sides; ++i) {
    sum += i;
  }
  return sum / sides;
}

function monthsToStr(months: number) {
  const pluralize = (word: string, n: number) => n !== 1 ? word + 's' : word;
  const years = Math.floor(months / 12);
  const yearStr = years > 0 ? `${years} ${pluralize('year', years)}, ` : '';
  const remainder = months % 12;
  return yearStr + `${remainder} ${pluralize('month', remainder)}`;
}
</script>

<template>
  <button @click="$router.push('/')" class="large">Home</button>
  <p>The time from January 1999 to September 2015 is <b>{{ monthsToStr(AkloJS.TOTAL_MONTHS) }}</b>.</p>
  <p>Every <b>1d6</b> months, gain <b>+1% to Foreign Language (Aklo)</b> and lose <b>1 SAN</b>.</p>
  <p>The mean roll on a d6 is <b>{{ D6_AVG }}</b>.</p>
  <h1>{{ name }}</h1>
  <h2>{{ sanity }} SAN</h2>
  <p>On average, you have {{ monthsToStr(remainingMonthsAvgNoProj) }} remaining if you do not project on to your Bonds.
  </p>
  <h2>Bonds</h2>
  <p>Each SAN loss can optionally be projected onto a Bond by subtracting <b>1d4</b> points from that Bond. However,
    when a Bond reaches zero you will lose <b>1/1d4 SAN (helplessness)</b> for becoming estranged from one of your
    anchors.</p>
  <p>The mean roll on a d4 is <b>{{ D4_AVG }}</b>.</p>
  <p>Your Bonds can sustain an additional <b>{{ additionalMonthsFromProj }}</b> months of projection without triggering
    additional SAN loss, using mean dice rolls.</p>
  <h3>That brings your mean total time left to <em>{{ monthsToStr(totalMonthsAvg) }}</em>.</h3>
</template>

<style scoped>
button {
  color: oklch(13% 0.028 261.692);
  background-color: oklch(90.2% 0.063 306.703);
  font-family: "Economica", sans-serif;
  font-weight: 400;
  font-style: normal;
  font-size: medium;
  border-radius: 0.375rem;
  border-style: hidden;
  padding: 2px;
}

button.large {
  height: 1.5rem;
  font-size: large;
  font-weight: bold;
  padding-bottom: 4px;
  padding-left: 4px;
  padding-right: 4px;
}
</style>
