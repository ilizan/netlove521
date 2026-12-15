<script setup>
// 复用固定数量的花瓣，每片单独设置落下、飘移和翻转的节奏。
const petals = Array.from({ length: 28 }, () => ({
  left: `${Math.random() * 100}%`,
  width: `${10 + Math.random() * 4}px`,
  '--drift': `${Math.random() * 50 - 25}vw`,
  '--fall': `${6 + Math.random() * 5}s`,
  '--sway': `${2 + Math.random() * 2}s`,
  '--delay': `${-Math.random() * 10}s`,
}))
</script>

<template>
  <div class="sakura" aria-hidden="true">
    <i v-for="(petal, index) in petals" :key="index" :style="petal" />
  </div>
</template>

<style scoped>
.sakura {
  position: fixed;
  inset: 0;
  overflow: hidden;
  pointer-events: none;
}

i {
  position: absolute;
  top: -16px;
  aspect-ratio: 0.85;
  border-radius: 90% 15%;
  background: linear-gradient(10deg, #ffb7c5, #ffc5d0);
  animation:
    fall var(--fall) linear var(--delay) infinite,
    sway var(--sway) ease-in-out var(--delay) infinite alternate;
}

@keyframes fall {
  from { translate: 0 0; opacity: 0.9; }
  to { translate: var(--drift) calc(100vh + 32px); opacity: 0.2; }
}

@keyframes sway {
  from { transform: translateX(-12px) rotate(-10deg); }
  to { transform: translateX(12px) rotate(95deg) rotateY(55deg); }
}

@media (prefers-reduced-motion: reduce) {
  .sakura { display: none; }
}
</style>
