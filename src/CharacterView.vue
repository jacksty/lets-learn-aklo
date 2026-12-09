<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Ref } from 'vue';
import * as AkloJS from './LetsLearnAklo.ts';

const { name } = defineProps<{ name: string }>();

interface Bond extends AkloJS.Bond {
  scoreLoss?: number,
  showLoss?: boolean,
  sanRoll?: number,
  sanLoss?: number,
}
const bonds: Ref<Bond[]> = ref(AkloJS.PC_BONDS[name]?.map((val) => ({ ...val })) ?? []);
const san = ref(AkloJS.CURRENT_SANITY[name] ?? 0);
const aklo = ref(AkloJS.AKLO_SKILL[name] ?? 1);
const month = ref(0);
const lastRoll: Ref<{ val: number | null, show: boolean }> = ref({ val: null, show: false });
const projected = ref(true);
const sanLoss = ref({ val: 0, show: false });

watch(san, (val, old) => {
  sanLoss.value.val = old - val;
  sanLoss.value.show = true;
});

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const d4 = AkloJS.dN.bind(null, 4);
const d6 = AkloJS.dN.bind(null, 6);
const d100 = AkloJS.dN.bind(null, 100);

function advance() {
  const roll = d6();
  lastRoll.value.val = roll;
  lastRoll.value.show = true;
  month.value += roll;

  if (month.value <= AkloJS.TOTAL_MONTHS) {
    --san.value;
    ++aklo.value;
    projected.value = false;
  }
}

function project(bond: Bond) {
  const roll = d4();
  bond.score -= roll;
  bond.scoreLoss = -roll;
  bond.showLoss = true;

  san.value += Math.min(sanLoss.value.val, roll);
  projected.value = true;

  if (bond.score <= 0) {
    // lose bond and san to helplessness
    bond.score = 0;
    loseSanToBond(bond);
    projected.value = bond.sanLoss === 0;
  }

  if (san.value < 0) {
    san.value = 0;
  }
}

function loseSanToBond(bond: Bond) {
  const sanRoll = d100();
  if (sanRoll <= san.value) {
    if (sanRoll === 1 || sanRoll % 11 === 0) {
      // lose nothing on crit success
      bond.sanLoss = 0;
    } else {
      // lose 1 on normal success
      bond.sanLoss = 1;
      --san.value;
    }
  } else {
    if (sanRoll === 100 || sanRoll % 11 === 0) {
      // crit fail, lose 4
      bond.sanLoss = 4;
      san.value -= 4;
    } else {
      // normal fail, lose 1d4
      const loss = d4();
      bond.sanLoss = loss;
      san.value -= loss;
    }
  }

  bond.sanRoll = sanRoll;
}
</script>
<template>
  <div style="display: flex; justify-content: space-between;">
    <button @click="$router.push('/')" class="large">Home</button>
    <button @click="$router.push(`/${name}/math`)" class="large" style="margin-right: 1rem;">Math Breakdown</button>
  </div>
  <p>Every <b>1d6</b> months, gain <b>+1% to Foreign Language (Aklo)</b> and lose <b>1 SAN</b>.</p>
  <p>We will starting counting in January 1999 and stop in September 2015.</p>
  <p>Each SAN loss can optionally be projected onto a Bond by subtracting <b>1d4</b> points from that Bond. However,
    when a Bond reaches zero you will lose <b>1/1d4 SAN (helplessness)</b> for becoming estranged from one of your
    anchors. This app does not take into account adaptation to helplessness.</p>
  <div>
    <h1>{{ AkloJS.FULL_PC_NAMES[name] }}</h1>
    <div class="san">
      <b>Sanity: {{ san }}</b>
      <Transition name="float-away" @enter="sanLoss.show = false">
        <span v-if="sanLoss.show" class="san-loss">{{ sanLoss.val < 0 ? '+' : '-' }}{{ Math.abs(sanLoss.val) }}</span>
      </Transition>
    </div>
    <div><b>Foreign Language (Aklo): {{ aklo }}%</b></div>
    <h2>Bonds</h2>
    <ul>
      <li v-for="bond in bonds" :key="bond.name" :data-bond-score="bond.score" class="bond">
        <span :class="{ estranged: bond.score < 1 }" style="margin-right: 1rem;">
          {{ bond.name }}: {{ bond.score }}
        </span>
        <button @click="project(bond)" :disabled="bond.score === 0 || san < 1 || projected">Project</button>
        <span class="san-roll" v-if="bond.score === 0">SAN roll: {{ bond.sanRoll }}</span>
        <Transition name="float-away" @enter="bond.showLoss = false">
          <span v-if="bond.showLoss" style="margin-left: 0.5rem; position: absolute;">{{ bond.scoreLoss }}</span>
        </Transition>
      </li>
    </ul>
  </div>
  <div style="display: flex; align-items: center;">
    <h2 style="margin-right: 2rem;">{{ MONTHS[month % 12] }} {{ 1999 + Math.floor(month / 12) }}</h2>
    <button @click="advance" :disabled="month >= AkloJS.TOTAL_MONTHS || san == 0" class="large">Advance Time</button>
    <Transition name="float-away" @enter="lastRoll.show = false">
      <div v-if="lastRoll.show" class="last-roll">{{ lastRoll.val }}</div>
    </Transition>
  </div>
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

button:disabled {
  color: oklch(44.6% 0.03 256.802);
  background-color: oklch(87.2% 0.01 258.338);
}

button.large {
  height: 1.5rem;
  font-size: large;
  font-weight: bold;
  padding-bottom: 4px;
  padding-left: 4px;
  padding-right: 4px;
}

.bond {
  position: relative;
}

.estranged {
  text-decoration: line-through;
}

.san-roll {
  background-color: oklch(90.5% 0.182 98.111);
  color: oklch(13% 0.028 261.692);
  margin-left: 1rem;
}

.last-roll {
  margin-left: 0.5rem;
  position: relative;
  font-weight: bolder;
  font-size: x-large;
}

.san {
  position: relative;

  .san-loss {
    position: absolute;
    margin-left: 0.5rem;
  }
}

.float-away-leave-from {
  opacity: 1;
}

.float-away-leave-to {
  opacity: 0;
  transform: translateY(-100%);
}

.float-away-leave-active {
  transition: all 1.2s ease-in;
}
</style>
