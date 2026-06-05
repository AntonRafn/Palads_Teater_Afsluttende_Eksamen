<template>
  <div class="kommende-side">

    <section class="kommende-hero wrapper">
      <h1 class="kommende-hero__titel">Kommende film</h1>
      <p class="kommende-hero__undertitel">Snart på det store lærred. Sæt kryds i kalenderen — her er filmene der kommer til Det Ny Palads Teatret.</p>
    </section>

    <div v-if="pending" class="loading wrapper">Henter film...</div>

    <div v-else class="kommende-grid wrapper">
      <NuxtLink
        v-for="film in kommende"
        :key="film.id"
        :to="`/film/${film.id}`"
        class="kommende-kort"
      >
        <div class="kommende-kort__plakat-wrapper">
          <img
            v-if="film.plakat"
            :src="film.plakat"
            :alt="film.titel"
            class="kommende-kort__plakat"
          />
          <div class="kommende-kort__overlay" />
        </div>
        <div class="kommende-kort__info">
          <span v-if="film.censur" class="kommende-kort__censur">{{ film.censur }}</span>
          <h2 class="kommende-kort__titel">{{ film.titel }}</h2>
          <p class="kommende-kort__premiere">Premiere {{ formatDato(film.premiere) }}</p>
        </div>
      </NuxtLink>
    </div>

  </div>
</template>

<script setup>
const { data, pending } = await useFetch('/api/film')

const kommende = computed(() => {
  if (!data.value?.film) return []
  return data.value.film.filter(f => f.forestillinger.length === 0)
})

const formatDato = (dato) => {
  if (!dato) return ''
  return new Date(dato).toLocaleDateString('da-DK', {
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  })
}

useSeoMeta({
  title: 'Kommende film — Palads Teatret',
})
</script>

<style scoped>
.kommende-side {
  min-height: 100vh;
  color: #ffffff;
}

.kommende-hero {
  padding: 3rem 0 2rem;
}

.kommende-hero__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 0.75rem;
}

.kommende-hero__undertitel {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  max-width: 600px;
}

.kommende-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 4rem;
}

.kommende-kort {
  flex: 1 1 calc(33.333% - 1rem);
  max-width: calc(33.333% - 1rem);
  position: relative;
  aspect-ratio: 2/3;
  overflow: hidden;
  cursor: pointer;
  text-decoration: none;
  display: block;
}

.kommende-kort__plakat-wrapper {
  position: relative;
  width: 100%;
  height: 100%;
}

.kommende-kort__plakat {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.kommende-kort:hover .kommende-kort__plakat {
  transform: scale(1.04);
}

.kommende-kort__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, transparent 60%);
}

.kommende-kort__info {
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding: 1.25rem;
}

.kommende-kort__censur {
  font-size: 9px;
  color: #E9C588;
  border: 0.5px solid #E9C588;
  padding: 2px 6px;
  display: inline-block;
  margin-bottom: 6px;
}

.kommende-kort__titel {
  font-size: 1.1rem;
  color: #ffffff;
  font-weight: 600;
  line-height: 1.3;
  margin-bottom: 4px;
}

.kommende-kort__premiere {
  font-size: 11px;
  color: #E9C588;
  letter-spacing: 0.06em;
  font-weight: 600;
  text-transform: uppercase;
}

.loading {
  padding: 4rem 0;
  color: #ffffff;
  font-size: 14px;
}

@media (max-width: 900px) {
  .kommende-kort {
    flex: 1 1 calc(50% - 0.75rem);
    max-width: calc(50% - 0.75rem);
  }
}

@media (max-width: 540px) {
  .kommende-kort {
    flex: 1 1 100%;
    max-width: 100%;
  }
}
</style>