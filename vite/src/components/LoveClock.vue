<script setup>
import { computed, onMounted, onUnmounted, ref } from 'vue'

// 原站 setFullYear(2012, 12, 31) 的月份从 0 开始，实际是 2013 年 1 月 31 日。
const start = new Date(2013, 0, 31, 21, 4).getTime()
const now = ref(Date.now())
const pad = (value) => String(value).padStart(2, '0')

const elapsed = computed(() => {
  const seconds = Math.floor((now.value - start) / 1000)
  return {
    days: Math.floor(seconds / 86400),
    hours: pad(Math.floor(seconds / 3600) % 24),
    minutes: pad(Math.floor(seconds / 60) % 60),
    seconds: pad(seconds % 60),
  }
})

let timer
onMounted(() => {
  timer = setInterval(() => {
    now.value = Date.now()
  }, 1000)
})
onUnmounted(() => clearInterval(timer))
</script>

<template>
  <section class="clock">
    <h2>lizan与lixiangyu相恋</h2>
    <div role="timer">
      第 <span>{{ elapsed.days }}</span> 天<br />
      <span>{{ elapsed.hours }}</span> 小时
      <span>{{ elapsed.minutes }}</span> 分钟
      <span>{{ elapsed.seconds }}</span> 秒
    </div>
    <p class="promise">一日三餐，四季有你。</p>
  </section>
</template>

<style scoped>
.clock {
  width: 70%;
  margin: 0 auto;
  padding: 10px 0;
  background: rgb(134 130 130 / 50%);
  font-variant-numeric: tabular-nums;
  text-shadow: 0 1px 3px rgb(0 0 0 / 75%);
}

h2 {
  display: inline;
  margin: 0;
  background: linear-gradient(to right, red, blue);
  background-clip: text;
  color: transparent;
  text-shadow: none;
  filter: drop-shadow(0 0 3px rgb(255 255 255 / 70%));
  font-size: 20px;
  font-weight: 100;
}

span {
  color: red;
  font-size: 20px;
  text-shadow: 0 0 3px rgb(255 255 255 / 75%), 3px 3px 1px rgb(0 0 0 / 20%);
}

.promise {
  margin: 6px 0 0;
  font-size: 16px;
  letter-spacing: 0.15em;
}
</style>
