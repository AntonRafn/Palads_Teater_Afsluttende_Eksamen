<template>
  <section class="hero">
    <video
      v-if="video"
      class="hero__billede"
      :src="video"
      autoplay
      muted
      loop
      playsinline
    />
    <img
      v-else
      :src="billede"
      :alt="alt"
      class="hero__billede"
    />
  </section>
</template>

<script setup>
defineProps({
  billede: String,
  alt: String,
  video: String,
})
</script>

<style scoped>
.hero {
  width: 100%;
  overflow: hidden;
}

.hero__billede {
  width: 100%;
  height: auto;
  display: block;
}
</style>