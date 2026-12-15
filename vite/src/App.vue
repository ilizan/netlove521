<script setup>
import { ref } from 'vue'
import LoveClock from './components/LoveClock.vue'
import Sakura from './components/Sakura.vue'
import PlayerControls from './components/PlayerControls.vue'
import Postcard from './components/Postcard.vue'
import envelope from './assets/envelope.svg'
import photo from './assets/background.jpg'
import { since } from './time'

const postcard = ref(null)
</script>

<template>
  <main class="cover">
    <div class="backdrop" aria-hidden="true">
      <img :src="photo" fetchpriority="high" alt="" />
    </div>
    <Sakura />

    <header class="masthead">
      <div class="signature" aria-label="Love 521">
        Love 521
        <svg viewBox="0 0 34 32" aria-hidden="true">
          <path d="M11 27C8 20-2 7 5 5c4-1 7 6 8 10C18 3 28-1 29 5c2 8-14 19-21 24" />
        </svg>
      </div>
      <PlayerControls />
    </header>

    <section class="title">
      <p class="since">Since <time :datetime="since.replaceAll('.', '-')">{{ since }}</time></p>
      <h1>Lizan <span>&amp;</span><br />Lixiangyu</h1>
      <p class="promise">一日三餐，四季有你。</p>
    </section>

    <footer>
      <LoveClock />
      <button class="letter" aria-label="拆开给你的信" aria-haspopup="dialog" @click="postcard.open()">
        <span>给你的信
          <svg viewBox="0 0 66 24" aria-hidden="true">
            <path d="M2 3Q24 26 61 10m-9-5 10 5-7 9" />
          </svg>
        </span>
        <img :src="envelope" alt="" />
      </button>
    </footer>
    <Postcard ref="postcard" />
  </main>
</template>
