<script setup>
import { onMounted, onUnmounted, ref } from 'vue'

const props = defineProps({ text: { type: String, required: true } })
const length = ref(0)
let timer

function type(direction) {
  length.value += direction
  if (length.value === props.text.length) {
    timer = setTimeout(() => type(-1), 700)
  } else if (length.value === 0) {
    timer = setTimeout(() => type(1), 1000)
  } else {
    const speed = direction === 1 ? 100 : 50
    timer = setTimeout(() => type(direction), speed * (1 + Math.random() / 2))
  }
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    length.value = props.text.length
    return
  }
  timer = setTimeout(() => type(1), 1000)
})
onUnmounted(() => clearTimeout(timer))
</script>

<template>
  <p :aria-label="text">
    <span aria-hidden="true">[{{ text.slice(0, length) }}<span class="cursor">|</span>]</span>
  </p>
</template>

<style scoped>
p {
  margin: 0;
  min-height: 60px;
  font: 20px "Long Cang", cursive;
  white-space: pre-line;
}

.cursor {
  animation: blink 0.7s infinite;
}

@keyframes blink {
  50% { opacity: 0; }
}

@media (prefers-reduced-motion: reduce) {
  .cursor { display: none; }
}
</style>
