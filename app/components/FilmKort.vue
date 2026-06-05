<template>
  <NuxtLink :to="`/film/${id}`" class="filmkort">
    <div class="filmkort__billede-wrapper">
      <img
        v-if="plakat"
        :src="plakat"
        :alt="titel"
        class="filmkort__billede"
      />
      <div class="filmkort__dato-badge" v-if="censurKort">{{ censurKort }}</div>
    </div>
    <div class="filmkort__indhold">
      <h3 class="filmkort__titel">{{ titel }}</h3>
      <p class="filmkort__meta">{{ spilletid }} min</p>
      <span class="filmkort__link">Se Spilletider</span>
    </div>
  </NuxtLink>
</template>

<script setup>
const props = defineProps({
  id: Number,
  titel: String,
  plakat: String,
  censur: String,
  spilletid: Number,
})

const censurKort = computed(() => {
  if (!props.censur) return ''
  const match = props.censur.match(/\d+/)
  return match ? match[0] : props.censur
})
</script>

<style scoped>
.filmkort {
  background: #1f1d2e;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  transition: opacity 0.2s;
}



.filmkort__billede-wrapper {
  position: relative;
}

.filmkort__billede {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.filmkort__dato-badge {
  position: absolute;
  bottom: 0.75rem;
  left: 0.75rem;
  background: #E9C588;
  color: #1a1825;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.05em;
  padding: 0.25rem 0.6rem;
  text-transform: uppercase;
}

.filmkort__indhold {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.filmkort__titel {
  font-size: 1.1rem;
  color: #E9C588;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.filmkort__meta {
  font-size: 12px;
  color: #ffffff;
  line-height: 1.6;
  margin-bottom: 1rem;
  flex: 1;
}

.filmkort__link {
  display: inline-block;
  border: 1px solid #E9C588;
  background: #E9C588;
  color: #1a1825;
  padding: 0.75rem 2rem;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  align-self: flex-start;
  transition: background 0.2s, color 0.2s;
}

.filmkort__link:hover {
  background: transparent;
  color: #E9C588;
}
</style>