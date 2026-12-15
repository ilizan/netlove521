<script setup>
import { ref } from 'vue'
import { drawPostcard, letter } from '../postcard'

const dialog = ref(null)
const back = ref(null)
const front = ref(null)
const date = ref('')
const showPhoto = ref(false)
const error = ref('')

async function open() {
  showPhoto.value = false
  date.value = ''
  error.value = ''
  dialog.value.showModal()
  try {
    date.value = await drawPostcard(back.value, front.value, new Date())
  } catch {
    error.value = '明信片加载失败，请关掉后重新拆信。'
  }
}

function save() {
  const link = document.createElement('a')
  link.download = `Love521-${date.value}-${showPhoto.value ? '照片' : '信'}.png`
  link.href = (showPhoto.value ? front : back).value.toDataURL('image/png')
  link.click()
}

defineExpose({ open })
</script>

<template>
  <dialog ref="dialog" aria-label="给你的信" @click.self="dialog.close()">
    <div class="viewer">
      <button class="close" aria-label="合上信" autofocus @click="dialog.close()">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M5 19 19 5" /></svg>
      </button>
      <div v-show="date" class="card" :class="{ flipped: showPhoto }">
        <canvas ref="back" width="1080" height="1440" role="img" :aria-label="letter.join(' ')" :aria-hidden="showPhoto"></canvas>
        <canvas ref="front" width="1080" height="1440" role="img" :aria-label="`${date} 的相恋纪念照`" :aria-hidden="!showPhoto"></canvas>
      </div>
      <div v-if="date" class="tools">
        <button @click="showPhoto = !showPhoto">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8a9 9 0 0 1 16-1l1 2m0-6v6h-6M20 16a9 9 0 0 1-16 1l-1-2m0 6v-6h6" /></svg>
          {{ showPhoto ? '读信' : '看照片' }}
        </button>
        <button @click="save">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5" /></svg>
          {{ showPhoto ? '保存照片' : '保存信笺' }}
        </button>
      </div>
      <p v-else role="status">{{ error || '正在拆信…' }}</p>
    </div>
  </dialog>
</template>

<style scoped>
dialog {
  color: var(--ivory);
  padding: 0;
  border: 0;
  background: transparent;
  max-width: 100%;
  max-height: 100%;
  overflow: visible;
}
dialog::backdrop {
  background: #170e0ac9;
  backdrop-filter: blur(10px);
}
.viewer {
  width: min(88vw, 530px, (100svh - 140px) * .75);
  min-width: min(240px, 80vw);
  text-align: center;
  perspective: 1600px;
  animation: unfold .5s ease-out;
}
@keyframes unfold {
  from { opacity: 0; transform: translateY(26px) rotate(-3deg); }
}
.close { margin-left: auto; margin-bottom: 6px; width: 44px; }
.card {
  position: relative;
  aspect-ratio: 3/4;
  transform-style: preserve-3d;
  transition: transform .8s cubic-bezier(.4,.05,.15,1);
}
.flipped { transform: rotateY(180deg); }
canvas {
  width: 100%;
  position: absolute;
  inset: 0;
  backface-visibility: hidden;
  box-shadow: 0 12px 38px #0005;
}
canvas:last-child { transform: rotateY(180deg); }
.tools {
  margin-top: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1em;
}
button {
  display: flex;
  min-height: 44px;
  align-items: center;
  justify-content: center;
  gap: 9px;
  padding: 0 9px;
  font-size: 15px;
  letter-spacing: .08em;
}
button:hover { color: var(--peach); }
svg { width: 19px; }
.close svg { width: 24px; }
@media (max-height: 460px) and (orientation: landscape) {
  .viewer { width: 63svh; min-width: 0; }
  .close, .tools { position: absolute; left: calc(100% + 12px); }
  .close { top: 0; }
  .tools { bottom: 0; flex-direction: column; gap: 4px; white-space: nowrap; }
}
</style>
