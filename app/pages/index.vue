<template>
  <div class="forside">

    <PageHero video="/video/palads.mp4" alt="Palads Teatret" />

    <!-- Velkommen -->
    <section class="velkommen wrapper">
      <h1 class="velkommen__titel">Velkommen til Nordjyllands nye Film Tempel</h1>
      <p class="velkommen__tekst">
        Træd ind i en verden af film og oplevelser. Palads Teatret byder dig velkommen
        til en luksuriøs biografoplevelse i hjertet af Frederikshavn.
      </p>
      <NuxtLink to="/program" class="velkommen__btn">Se Program</NuxtLink>
    </section>

        <!-- Fremhævede events -->
  <section class="sektion wrapper">
  <div class="sektion__header">
    <h2 class="sektion__titel">Fantastiske Events</h2>
    <NuxtLink to="/events" class="sektion__link">Alle Events →</NuxtLink>
  </div>
  <div class="events__grid">
    <NuxtLink :to="event.link" class="event__kort" v-for="event in events" :key="event.id">
      <div class="event__billede-wrapper">
        <img :src="event.billede" :alt="event.titel" class="event__billede" />
        <div class="event__dato-badge">{{ event.dato }}</div>
      </div>
      <div class="event__indhold">
        <div class="event__meta">
          <span class="event__tid">🗓 {{ event.tidspunkt }}</span>
        </div>
        <h3 class="event__titel">{{ event.titel }}</h3>
        <p class="event__tekst">{{ event.tekst }}</p>
        <span class="event__link">Læs mere</span>
      </div>
    </NuxtLink>
  </div>
</section>

    <!-- Info-bokse -->
  <section class="info wrapper">
    <div class="info__kort" v-for="boks in infoBokse" :key="boks.titel">
      <div class="info__ikon">
        <img :src="boks.ikon" :alt="boks.titel" />
      </div>
      <div class="info__indhold">
        <h3 class="info__titel">{{ boks.titel }}</h3>
        <p class="info__tekst">{{ boks.tekst }}</p>
      </div>
    </div>
  </section>



<!-- Fremhævede film -->
    <section class="sektion wrapper">
      <div class="sektion__header">
        <h2 class="sektion__titel">Vises nu</h2>
      </div>
      <div v-if="pending" class="loading">Henter film...</div>
      <div v-else class="film__grid">
        <FilmKort
          v-for="film in visesNu"
          :key="film.id"
          :id="film.id"
          :titel="film.titel"
          :plakat="film.plakat"
          :censur="film.censur"
          :spilletid="film.spilletid"
        />
      </div>
    </section>

    <!-- Forespørgsel -->
    <section class="forespørgsel wrapper">
      <div class="forespørgsel__boks">
        <h2 class="forespørgsel__titel">Savner du en film på programmet?</h2>
        <p class="forespørgsel__tekst">Hos Det Ny Palads Teatret lytter vi til vores gæster. Hvis der er en film du brænder for at se på det store lærred, så send os en forespørgsel. Vi er altid interesserede i at høre jeres ønsker og gør vores bedste for at imødekomme dem.</p>
        <NuxtLink to="/kontakt" class="forespørgsel__btn">Gå til forespørgsel</NuxtLink>
      </div>
    </section>
  </div>
</template>

<script setup>
// Film fra API
const { data, pending } = await useFetch('/api/film')

const visesNu = computed(() => {
  if (!data.value?.film) return []
  return data.value.film.filter(f => f.forestillinger.length > 0).slice(0, 3)
})

// Statiske info-bokse
const infoBokse = [
  {
    titel: 'Det Store Lærred',
    tekst: 'Oplev film på Danmarks største cinemascope lærred. Premium Large Format Cinema i verdensklasse — sådan som instruktøren mente det.',
    ikon: '/ikoner/store_laerred.svg',
  },
  {
    titel: 'Dolby Atmos Lyd',
    tekst: 'Vi tager nydelse seriøst. Vores Dolby Atmos lydsystemer sætter dig midt i filmen med lyd der fylder hele salen fra gulv til loft.',
    ikon: '/ikoner/dolby.svg',
  },
  {
    titel: 'Komfort i Verdensklasse',
    tekst: 'Sæt dig godt til rette i vores premium recliner-sæder. Hver plads er designet til at du kan nyde filmen i fuldstændig ro og komfort.',
    ikon: '/ikoner/komfort_stol.svg',
  }
]

// Hardcodede events
const events = [
  {
    id: 1,
    titel: 'Japanske dage',
    dato: '23. – 25. Januar',
    tidspunkt: '31. Juni · 18:30',
    tekst: 'Oplev et udvalg af japanske film over tre dage i en unik stemning.',
    billede: '/events/japanske_dage.jpg',
    link: '/events/japanske_dage'
  },
  {
    id: 2,
    titel: 'Dirch Passer 100 år',
    dato: '14. Februar',
    tidspunkt: '14. Februar · 19:00',
    tekst: 'En ægte dansk folkekomedie-klassiker fyldt med charme og brede smil. Fejr 100-året for Danmarks mest elskede komiker.',
    billede: '/events/dirch_100_aar.jpg',
    link: '/events/dirch_100_aar'
  },
  {
    id: 3,
    titel: 'SeniorBio',
    dato: 'Torsdag den 11. Juni',
    tidspunkt: '11. Juni · 10:30',
    tekst: 'Velkommen til SeniorBio! Vi mødes 30 min. inden filmstart til kaffe og godt selskab i foyeren. Film vises ved seniorvenlig volume og med undertekster.',
    billede: '/events/senior_bio.png',
    link: '/events/senior_bio'
  }
]
</script>

<style scoped>
/* ── Velkommen ── */
.velkommen {
  padding: 4rem 0;
}

.velkommen__titel {
  font-size: 4rem;
  color: #E9C588;
  margin-bottom: 1rem;
}

.velkommen__tekst {
  font-size: 1.8rem;
  line-height: 1.7;
  color: #ffffff;
  margin-bottom: 2rem;
}

.velkommen__btn {
  display: inline-block;
  background: #E9C588;
  color: #1a1825;
  border: 1px solid #E9C588;
  padding: 0.75rem 2rem;
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.velkommen__btn:hover {
  background: transparent;
  color: #E9C588;
}

/* ── Sektions-header (bruges til både film og events) ── */
.sektion {
  padding: 2rem 0 4rem;
}

.sektion__header {
  display: flex;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 1.5rem;
}

.sektion__titel {
  font-size: 2rem;
  font-weight: 400;
  color: #E9C588;
  font-style: italic;
}

.sektion__link {
  font-size: 2rem;
  color: #E9C588;
  text-decoration: none;
  transition: opacity 0.2s;
}

.sektion__link:hover {
  opacity: 0.75;
}

/* ── Film grid ── */
.film__grid {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 1rem;
}
.film__grid > * {
  flex: 1
}



/* ── Info-bokse ── */
.info {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 1.5rem;
  padding: 2rem 0;
  border-top: 1px solid rgba(201, 168, 76, 0.15);
  border-bottom: 1px solid rgba(201, 168, 76, 0.15);
}

.info__kort {
  display: flex;
  align-items: flex-start;
  gap: 1.25rem;
  padding: 1.5rem 0;
}

.info__ikon {
  flex-shrink: 0;
  width: 44px;
  height: 44px;
  opacity: 0.75;
}

.info__ikon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.info__titel {
  font-size: 1rem;
  font-weight: 600;
  color: #E9C588;
  margin-bottom: 0.4rem;
}

.info__tekst {
  font-size: 13px;
  color: #ffffff;
  line-height: 1.6;
  margin-bottom: 0.75rem;
}

.info__link {
  font-size: 13px;
  color: #E9C588;
  text-decoration: none;
  letter-spacing: 0.03em;
  transition: opacity 0.2s;
}

.info__link:hover {
  opacity: 0.75;
}

@media (max-width: 768px) {
  .info {
    grid-template-columns: 1fr;
  }
}

/* ── Events grid ── */
.events__grid {
  display: flex;
  gap: 1.5rem;
}

.events__grid > * {
  flex: 1;
  min-width: 0;
}

.event__kort {
  background: #1f1d2e;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.event__billede-wrapper {
  position: relative;
}

.event__billede {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.event__dato-badge {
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

.event__indhold {
  padding: 1.25rem;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.event__meta {
  margin-bottom: 0.5rem;
}

.event__tid {
  font-size: 12px;
  color: #ffffff;
}

.event__titel {
  font-size: 1.1rem;
  color: #E9C588;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.event__tekst {
  font-size: 13px;
  color: #9e9589;
  line-height: 1.6;
  margin-bottom: 1rem;
  flex: 1;
}

.event__link {
  display: inline-block;
  background: #E9C588;
  border: 1px solid #E9C588;
  color: #1a1825;
  padding: 0.75rem 2rem;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  align-self: flex-start;
}

.event__link:hover {
  background: transparent;
  color: #E9C588;
}

@media (max-width: 900px) {
  .events__grid {
    flex-wrap: wrap;
  }

  .events__grid > * {
    flex: 1 1 calc(50% - 0.75rem);
  }
}

@media (max-width: 540px) {
  .events__grid > * {
    flex: 1 1 100%;
  }
}

.forespørgsel {
  padding: 4rem 0;
}

.forespørgsel__boks {
  background: #1f1d2e;
  border: 1px solid rgba(233, 197, 136, 0.2);
  padding: 3rem;
  max-width: 700px;
  margin: 0 auto;
}

.forespørgsel__titel {
  font-size: 1.8rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 1rem;
}

.forespørgsel__tekst {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  margin-bottom: 2rem;
}

.forespørgsel__btn {
  display: inline-block;
  background: #E9C588;
  border: 1px solid #E9C588;
  color: #1a1825;
  padding: 0.75rem 2rem;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.forespørgsel__btn:hover {
  background: transparent;
  color: #E9C588;
}

/* ── Loading ── */
.loading {
  color: #9e9589;
  font-size: 14px;
  padding: 2rem 0;
}
</style>