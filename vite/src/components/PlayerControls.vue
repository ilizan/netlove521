<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import music from '../assets/2104.mp3'

const audio = ref(null)
const playing = ref(false)
const fullscreen = ref(false)
const error = ref('')
const canExpand = document.fullscreenEnabled

async function toggleMusic() {
  const player = audio.value
  error.value = ''
  if (!player.paused) {
    player.pause()
    return
  }
  player.volume = 0.6
  try {
    await player.play()
  } catch (e) {
    if (e.name !== 'AbortError') error.value = '音乐未能播放，请再试一次'
  }
}

function syncScreen() {
  fullscreen.value = Boolean(document.fullscreenElement)
}

async function toggleScreen() {
  error.value = ''
  try {
    if (document.fullscreenElement) await document.exitFullscreen()
    else await document.documentElement.requestFullscreen()
  } catch {
    error.value = '当前浏览器无法切换全屏'
  }
}

onMounted(() => document.addEventListener('fullscreenchange', syncScreen))
onUnmounted(() => document.removeEventListener('fullscreenchange', syncScreen))
</script>

<template>
  <div class="controls">
    <audio ref="audio" :src="music" loop preload="none" @playing="playing = true" @pause="playing = false" />
    <button
      class="sound"
      :class="{ playing }"
      :title="playing ? '暂停音乐《21:04》' : '播放音乐《21:04》'"
      :aria-label="playing ? '暂停音乐' : '播放音乐'"
      @click="toggleMusic"
    >
      <i v-for="n in 5" :key="n"></i>
    </button>
    <button
      v-if="canExpand"
      :title="fullscreen ? '退出全屏' : '全屏欣赏'"
      :aria-label="fullscreen ? '退出全屏' : '全屏欣赏'"
      @click="toggleScreen"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path v-if="fullscreen" d="M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6" />
        <path v-else d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6" />
      </svg>
    </button>
    <p role="status">{{ error }}</p>
  </div>
</template>

<style scoped>
.controls {
  position: relative;
  display: flex;
  gap: 12px;
}
button {
  border: 1px solid #fff3db66;
  border-radius: 50%;
  width: 44px;
  height: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  background: #21110822;
  transition: background .3s, border-color .3s;
}
button:hover, .playing { border-color: var(--peach); background: #f8d0a922; }
svg { width: 19px; }
i { width: 1.5px; height: 7px; background: currentColor; border-radius: 2px; }
i:nth-child(2) { height: 14px; animation-delay: -.4s; }
i:nth-child(3) { height: 20px; animation-delay: -.8s; }
i:nth-child(4) { height: 12px; animation-delay: -.2s; }
i:nth-child(5) { animation-delay: -.6s; }
.playing i { animation-name: music; animation-duration: .75s; animation-iteration-count: infinite; animation-direction: alternate; }
@keyframes music {
  0% { transform: scaleY(.35); }
  60% { transform: scaleY(1.2); }
  100% { transform: scaleY(.65); }
}
p { position: absolute; top: 115%; right: 0; font-size: 13px; white-space: nowrap; }
</style>
