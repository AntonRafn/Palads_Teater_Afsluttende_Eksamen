<template>
  <div class="film-side">

    <p v-if="pending" class="loading">Henter film...</p>

    <template v-else-if="film">
      

      <!-- HERO: YouTube trailer -->
      <section class="hero">
        <iframe
          v-if="film.youtube"
          :src="`https://www.youtube.com/embed/${film.youtube}?rel=0`"
          class="hero__video"
          frameborder="0"
          allow="autoplay; fullscreen"
        />
        <div class="hero__overlay" />
      </section>

      <!-- INFO + SPILLETIDER -->
       <nav class="breadcrumb wrapper">
          <NuxtLink to="/">Forside</NuxtLink>
          <span>›</span>
          <NuxtLink to="/program">Program</NuxtLink>
          <span>›</span>
          <span>{{ film.titel }}</span>
        </nav>
      <section class="info wrapper">

        <!-- Venstre: titel + omtale + knapper + spilletider -->
        <div class="info__venstre">
          <h1 class="info__titel">{{ film.titel }}</h1>
          <span v-if="film.censur" class="info__censur">{{ film.censur }}</span>
          <p class="info__omtale">{{ film.omtale }}</p>
          <div class="info__knapper">
            <a
              v-if="film.imdb"
              :href="`https://www.imdb.com/title/${film.imdb}`"
              target="_blank"
              class="info__btn info__btn--guld"
            >
              <i class="ti ti-brand-imdb"></i> IMDB
            </a>
          </div>

          <!-- Spilletider -->
          <div class="spilletider">
            <h2 class="spilletider__titel">Spilletider</h2>
            <div
              v-for="gruppe in forestillingerGrupperet"
              :key="gruppe.dato"
              class="spilletider__gruppe"
            >
              <h3 class="spilletider__dato">{{ formatDato(gruppe.dato) }}</h3>
              <div class="spilletider__tider">
                <div
                  v-for="forestilling in gruppe.tider"
                  :key="forestilling.id"
                  class="forestilling"
                >
                  <span class="forestilling__badge" v-if="forestilling.specialTitel">
                    {{ forestilling.specialTitel }}
                  </span>
                  <a
                    :href="forestilling.deeplink"
                    target="_blank"
                    class="ticket"
                    :class="{ udsolgt: !forestilling.kanSaelges }"
                  >
                    <div class="ticket__body">
                      <div class="ticket__sal">{{ forestilling.sal }}</div>
                      <div class="ticket__tid">{{ formaterTid(forestilling.tidspunkt) }}</div>
                      <div class="ticket__punch-right"></div>
                    </div>
                    <div class="ticket__stub">
                      <span class="ticket__stub-text">Køb</span>
                      <div class="ticket__punch-left"></div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Højre: plakat + metadata -->
        <div class="info__hoejre">
          <img :src="film.plakat" :alt="film.titel" class="info__plakat" />

          <div class="info__metadata">
            <div class="info__meta-item" v-if="film.premiere">
              <span class="info__meta-label">Premiere</span>
              <span class="info__meta-value">{{ film.premiere }}</span>
            </div>
            <div class="info__meta-item" v-if="film.instruktion">
              <span class="info__meta-label">Instruktør</span>
              <span class="info__meta-value">{{ film.instruktion }}</span>
            </div>
            <div class="info__meta-item" v-if="film.genrer?.length">
              <span class="info__meta-label">Genre</span>
              <span class="info__meta-value">{{ film.genrer.join(', ') }}</span>
            </div>
            <div class="info__meta-item" v-if="film.spilletid">
              <span class="info__meta-label">Spilletid</span>
              <span class="info__meta-value">{{ film.spilletid }} min</span>
            </div>
          </div>
        </div>

      </section>

    </template>

    <p v-else class="loading">Film ikke fundet</p>

  </div>
</template>

<script setup>
const route = useRoute()
const id = route.params.id

const { data: film, pending } = await useFetch(`/api/film/${id}`)

const forestillingerGrupperet = computed(() => {
  if (!film.value?.forestillinger) return []

  const grupper = {}
  for (const forestilling of film.value.forestillinger) {
    const dato = forestilling.tidspunkt?.split(' ')[0]
    if (!dato) continue
    if (!grupper[dato]) grupper[dato] = []
    grupper[dato].push(forestilling)
  }

  return Object.entries(grupper).map(([dato, tider]) => ({ dato, tider }))
})

function formaterTid(tidspunkt) {
  if (!tidspunkt) return ''
  const dele = tidspunkt.split(' ')
  return dele[1]?.slice(0, 5) ?? tidspunkt
}

function formatDato(dato) {
  return new Date(dato).toLocaleDateString('da-DK', {
    weekday: 'long',
    day: '2-digit',
    month: 'long'
  })
}
</script>

<style scoped>

/* ── Breadcrumb ── */
.breadcrumb {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 1.5rem 0;
  font-size: 13px;
  color: #9e9589;
}

.breadcrumb a {
  color: #9e9589;
  text-decoration: none;
  transition: color 0.2s;
}

.breadcrumb a:hover {
  color: #E9C588;
}

.breadcrumb span:last-child {
  color: #ffffff;
}


.film-side {
  min-height: 100vh;
  color: #ffffff;
}

/* ── Hero ── */
.hero {
  position: relative;
  width: 100%;
  aspect-ratio: 16/9;
  background: #0d0c14;
  overflow: hidden;
}

.hero__video {
  width: 100%;
  height: 100%;
  pointer-events: auto;
}

.hero__overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(to bottom, transparent 60%, #1a1825 100%);
  pointer-events: none;
}

/* ── Info layout ── */
.info {
  display: flex;
  gap: 4rem;
  padding-top: 3rem;
  padding-bottom: 4rem;
  align-items: flex-start;
}

/* ── Venstre ── */
.info__venstre {
  flex: 1;
  min-width: 0;
}

.info__titel {
  font-size: 2.8rem;
  color: #E9C588;
  font-weight: 700;
  line-height: 1.15;
  margin-bottom: 1rem;
}

.info__censur {
  display: inline-block;
  font-size: 11px;
  color: #E9C588;
  border: 0.5px solid #E9C588;
  padding: 3px 8px;
  margin-bottom: 1rem;
}

.info__omtale {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  max-width: 600px;
  margin-bottom: 1.5rem;
  margin-top: 0.75rem;
}

.info__knapper {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
  margin-bottom: 2.5rem;
}

.info__btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1.25rem;
  border: 1px solid #3a3748;
  color: #ffffff;
  font-size: 13px;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
}

.info__btn:hover {
  border-color: #E9C588;
  color: #E9C588;
}

.info__btn--guld {
  background: #E9C588;
  border-color: #E9C588;
  color: #1a1825;
  font-weight: 600;
}

.info__btn--guld:hover {
  background: #d4b45e;
  border-color: #d4b45e;
  color: #1a1825;
}

/* ── Spilletider ── */
.spilletider {
  border-top: 1px solid #2a2838;
  padding-top: 2rem;
}

.spilletider__titel {
  font-size: 1.4rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

.spilletider__gruppe {
  margin-bottom: 1.5rem;
}

.spilletider__dato {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.spilletider__tider {
  display: flex;
  gap: 0.75rem;
  flex-wrap: wrap;
}

.forestilling {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.forestilling__badge {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #E9C588;
  white-space: nowrap;
}

/* ── Ticket ── */
.ticket {
  display: flex;
  text-decoration: none;
  cursor: pointer;
  position: relative;
}

.ticket__body {
  position: relative;
  background: #E9C588;
  border-right: none;
  padding: 0.5rem 0.85rem;
  transition: all 0.3s ease;
  z-index: 2;
}

.ticket__sal {
  font-size: 9px;
  color: #FFFFFF;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 2px;
  white-space: nowrap;
}

.ticket__tid {
  font-size: 18px;
  font-weight: 700;
  color: #FFFFFF;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.ticket__punch-right {
  position: absolute;
  right: -7px;
  top: 50%;
  transform: translateY(-50%);
  width: 13px;
  height: 13px;
  background: #292733;
  border-radius: 50%;
  z-index: 3;
}

.ticket__stub {
  position: relative;
  background: #E9C588;
  padding: 0.5rem 0.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform: translateX(-2px);
  z-index: 1;
  border-left: 0.3rem solid white;
}

.ticket__stub-text {
  font-size: 8px;
  color: #FFFFFF;
  writing-mode: vertical-rl;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.ticket__punch-left {
  position: absolute;
  left: -7px;
  top: 50%;
  transform: translateY(-50%);
  width: 13px;
  height: 13px;
  background: #292733;
  border-radius: 50%;
  z-index: 3;
}

.ticket:hover .ticket__stub {
  transform: translateX(7px) rotate(3deg) translateY(2px);
  opacity: 0.7;
}

/* ── Højre ── */
.info__hoejre {
  flex: 0 0 260px;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  position: sticky;
  top: 2rem;
}

.info__plakat {
  width: 100%;
  display: block;
  filter: drop-shadow(-8px 8px 24px rgba(0,0,0,0.8));
}

.info__metadata {
  display: flex;
  flex-direction: column;
}

.info__meta-item {
  display: flex;
  flex-direction: column;
  padding: 0.75rem 0;
  border-bottom: 1px solid #2a2838;
}

.info__meta-item:first-child {
  border-top: 1px solid #2a2838;
}

.info__meta-label {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #E9C588;
  margin-bottom: 0.2rem;
}

.info__meta-value {
  font-size: 14px;
  color: #ffffff;
}

/* ── Loading ── */
.loading {
  padding: 4rem;
  color: #ffffff;
  font-size: 14px;
  text-align: center;
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .info {
    flex-direction: column;
    gap: 2rem;
  }

  .info__hoejre {
    width: 100%;
    flex-direction: row;
    align-items: flex-start;
    position: static;
  }

  .info__plakat {
    width: 140px;
  }

  .info__metadata {
    flex: 1;
  }

  .info__titel {
    font-size: 2rem;
  }
}

@media (max-width: 540px) {
  .info__hoejre {
    flex-direction: column;
  }

  .info__plakat {
    width: 100%;
    max-width: 200px;
  }
}
</style>