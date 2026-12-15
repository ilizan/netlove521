<script setup>
const petals = Array.from({ length: 16 }, (_, i) => ({
  left: (i + Math.random()) * 6.25 + '%',
  width: 5 + Math.random() * 10 + 'px',
  '--drift': -(8 + Math.random() * 14) + 'vw',
  '--fall': 14 + Math.random() * 12 + 's',
  '--delay': -Math.random() * 25 + 's',
}))
</script>

<template>
  <div class="petals" aria-hidden="true">
    <i v-for="(style, i) in petals" :key="i" :style="style"></i>
  </div>
</template>

<style scoped>
.petals {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: -1;
}
i {
  position: absolute;
  top: -30px;
  aspect-ratio: .65;
  border-radius: 90% 15% 80% 30%;
  background: linear-gradient(35deg, #fd9767, #fff2d5);
  animation: fall var(--fall) linear var(--delay) infinite, sway 4s ease-in-out var(--delay) infinite alternate;
}
i:nth-child(3n) { filter: blur(3px); }
i:nth-child(even) { animation-direction: normal, alternate-reverse; }
@keyframes fall {
  from { translate: 10vw 0; opacity: 0; }
  25%, 68% { opacity: .5; }
  to { translate: var(--drift) calc(100vh + 48px); opacity: 0; }
}
@keyframes sway {
  from { transform: translateX(-2vw) rotate(-30deg) rotateX(70deg); }
  to { transform: translateX(2vw) rotate(110deg) rotateY(60deg); }
}
@media (prefers-reduced-motion: reduce) {
  .petals { display: none; }
}
</style>
