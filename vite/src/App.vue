<script setup>
import LoveClock from './components/LoveClock.vue'
import Typewriter from './components/Typewriter.vue'
import Sakura from './components/Sakura.vue'

const message = '一个人，一座城，一世心疼。\n一个人，一支伞，一世等待。'
</script>

<template>
  <main class="page">
    <header class="hero">
      <h1 aria-label="Love521">Lov<span class="heart" aria-hidden="true">&#xe60b;</span>521</h1>
      <Typewriter :text="message" />
    </header>
    <LoveClock />
    <Sakura />
  </main>
</template>
