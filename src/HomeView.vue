<script setup lang="ts">
import { useRouter } from 'vue-router';

const router = useRouter();

function selectCharacter(name: string) {
  router.push(`/${name}`);
}
</script>

<template>
  <h1>Let's Learn Aklo!</h1>
  <p>
    Linguists regard Aklo as all but an urban legend. Those who acknowledge it at all consider it a language isolate of
    uncertain origin. Only the most discreditable occult scholars and psycholinguists say it shapes behavior and even
    reality.
  </p>
  <p>
    The meaning of the word "Aklo" is long forgotten. Nothing within the language itself suggests it. Some
    particularly
    notorious texts claim Aklo was the language of the mythical serpent folk of fabled Valusia. If that is true, it was
    hardly their invention. From all experience and evidence—and experience of Aklo is the only source of evidence about
    it—Aklo preceded all Earthly languages. Perhaps it preceded Earth and even language itself.
  </p>
  <p>
    <strong>Every word in Aklo reveals layers of meaning and implication.</strong>
    Every phrase, every syllable, every utterance is a new, fractal unveiling. Aklo facilitates depths of comprehension
    of which a mere <i>translation</i> is the flattest and feeblest shadow.
    <q class="aklo" :style="{ animationDelay: `${Math.random() * 3}s` }">Ph’nglui
      mglw’nafh Cthulhu R’lyeh
      wgah’nagl fhtagn</q>, a policeman once heard,
    and had it translated as
    <q>In his house at R’lyeh dead Cthulhu waits dreaming</q>: an interpretation as true and yet vacuous
    as seeing a flicker in the night sky and calling it merely a "star."
  </p>
  <ul>
    <div style="margin-bottom: 0.3rem;">
      Inside Club Apocalypse, you found the Aklo word
      <q class="aklo" :style="{ animationDelay: `${Math.random() * 7}s` }">Ar’lrg ilu</q>
      scrawled on the inside of a
      bathroom stall. You now deeply understand multiple
      facets of its meaning:
    </div>
    <li><q>A creation that necessarily encompasses its own destruction.</q></li>
    <li><q>Humor and joy arising only from the terror of the unexpected.</q></li>
    <li><q>The need to spill the blood of life to create new life.</q></li>
    <li><q>The emergence of life itself as a mechanism of universal entropy and the death of everything.</q></li>
  </ul>
  <h2>Aklo is a virus</h2>
  <p class="cen">
    A thing not dead but not alive, an inert intrusion that activates when exposed to a host. In the brain and mouth of
    a thinking creature it can do the one and only thing for which it exists: replicating itself. A human learns Aklo by
    being exposed to Aklo under the right conditions.
  </p>
  <h2>Aklo is addictive</h2>
  <p class="cen">
    Hearing and understanding a word in Aklo is a blossoming of awareness, gaining perfect sight after a lifetime of
    blindness, knowing connections of meaning that explain facets of reality you never knew were there, a source of
    weeping joy.
  </p>
  <h2>Aklo is corrosive</h2>
  <p class="cen">
    It frames prismatic layers of ideas and motivations through a lens of perfect comprehension without the interference
    of restraint, of seeking the way others might see things. Empathy wastes away, vestigial, worse than useless, a
    burden to understanding and to the perfect ecstasy of bloodletting.
  </p>
  <h2>Aklo is causality and reality</h2>
  <p class="cen">
    Aklo is the language of sorcery, which is to say the orientation of comprehension and will to the direction of
    unseen currents of effect that shape
    all we see. Aklo is the language of thoughts sensed in the dead of night from distant, sleeping minds older than the
    Earth. Aklo is the source of ancient names incomprehensible to human ears.
  </p>
  <h2>Learning the first principles of Aklo is not easy for the human mind</h2>
  <p class="cen">
    Most sorcerers execute rituals using Aklo phrases with no comprehension of the language.
    The syllables of Aklo have many consonants, often with a “sing-song” of humming before or after. Length, timbre, and
    tone are important. Attaining such a profound insight into the nature of the cosmos and its perception typically
    takes a ritual such as <em>Aklo Awakening</em>. But
    once you have even <b>1%</b> in the <b>Foreign Language (Aklo)</b> skill, revelations flower in your mind.
    <br>Every <b>1D6</b> months, you lose <b>1 SAN</b> and gain <b>+1%</b> in <b>Foreign Language (Aklo)</b>.
    <br>There is no way to stop this awakening.
  </p>
  <div style="margin-top: 5rem">
    <h1>Who Are You?</h1>
    <div class="char-select">
      <button @click="selectCharacter('conrad')">Conrad Winston Sterling, IV</button>
      <button @click="selectCharacter('justin')">Justin Nigel Time</button>
    </div>
  </div>
</template>

<style scoped>
q {
  font-style: italic;
}

p.cen {
  text-align: center;
  padding-left: 8%;
  padding-right: 8%;
}

h1,
h2,
h3 {
  text-align: center;
}

.aklo {
  text-shadow: 0px 0px #ec2225, 0px 0px #00c2cb, 0px 0px #ec2225, 0px 0px #00c2cb;
  animation: 27s infinite alternate cubic-bezier(.47, 0, .74, .71) text-glitch;
}

@keyframes text-glitch {
  from {
    text-shadow: 0px 0px #ec2225, 0px 0px #00c2cb, 0px 0px #ec2225, 0px 0px #00c2cb;
  }

  33% {
    text-shadow: 0px -2px #ec2225, 0px 2px #00c2cb, -2px 0px #ec2225, 2px 0px #00c2cb;
  }

  50% {
    text-shadow: 0px -4px #ec2225, 0px 0px #00c2cb, -0px 0px #ec2225, 4px 0px #00c2cb;
  }

  to {
    text-shadow: 0px -0px #ec2225, 0px 4px #00c2cb, -4px 0px #ec2225, 0px 0px #00c2cb;
  }
}

.char-select {
  width: 100%;
  display: flex;
  justify-content: center;

  button {
    margin: 1rem;
    background-color: oklch(90.2% 0.063 306.703);
    font-family: "Economica", sans-serif;
    font-weight: 400;
    font-style: normal;
    font-size: large;
    border-radius: 0.375rem;
    border-style: hidden;
    padding: 4px;
  }
}
</style>
