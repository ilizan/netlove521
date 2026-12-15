<script setup>
import { onMounted, onUnmounted, ref } from 'vue'
import { elapsedAt } from '../time'

const elapsed = ref(elapsedAt(Date.now()))
let timer
onMounted(() => {
  timer = setInterval(() => { elapsed.value = elapsedAt(Date.now()) }, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="clock">
    <h2>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21C5 15 1 12 1 7a5.6 5.6 0 0 1 11-1 5.6 5.6 0 0 1 11 1c0 5-4 8-11 14Z" />
      </svg>
      我们已相恋
    </h2>
    <div role="timer" aria-label="相恋时长">
      <span v-for="(value, unit) in elapsed" :key="unit"><b>{{ value }}</b>{{ unit }}</span>
    </div>
  </section>
</template>

<style scoped>
h2 {
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--peach);
  font: 400 clamp(15px, 1.15vw, 21px)/1.4 WenKai, serif;
  letter-spacing: .2em;
}
h2::after {
  content: "";
  width: 64px;
  height: 1px;
  background: linear-gradient(90deg, #e5b48e99, transparent);
}
svg { width: 16px; fill: #ef9b8b; stroke: none; animation: beat 1.9s ease-in-out infinite; }
@keyframes beat {
  12%, 32% { transform: scale(1.16); }
  0%, 23%, 44% { transform: scale(1); }
}
[role=timer] {
  margin-top: 12px;
  display: flex;
  align-items: baseline;
  gap: .62em;
  font-size: clamp(34px, 3.3vw, 64px);
}
span {
  display: inline-flex;
  align-items: baseline;
  gap: .55em;
  color: #f1d9bf;
  font: 400 .39em/1 WenKai, serif;
}
b {
  min-width: 1em;
  color: var(--ivory);
  font: 400 2.564em/1 Display, serif;
  font-variant-numeric: lining-nums tabular-nums;
}
@media (max-aspect-ratio: 19/20), (max-width: 600px) {
  h2 { gap: 7px; font-size: 14px; }
  svg { width: 13px; }
  [role=timer] { font-size: clamp(22px, 6.5vw, 40px); gap: .4em; margin-top: 7px; }
  span { gap: .25em; font-size: .46em; }
  b { font-size: 2.17em; }
}
</style>
