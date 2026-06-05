<template>
  <div class="events-side">

    <section class="events-header wrapper">
      <h1 class="events-header__titel">Events</h1>
      <p class="events-header__tekst">Hos Det Ny Palads Teatret handler det om mere end bare film. Vi byder løbende på særlige oplevelser — fra gallapremierer og filmfestivaler til kulturelle aftener med mad, musik og fællesskab.</p>
    </section>

    <section class="events-grid wrapper">
      <NuxtLink
        v-for="event in events"
        :key="event.id"
        :to="event.link"
        class="event__kort"
      >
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
          <span class="event__link">Læs mere →</span>
        </div>
      </NuxtLink>
    </section>

  </div>
</template>

<script setup>
const events = [
  {
    id: 1,
    titel: 'Japanske Dage 2026',
    dato: '23. – 25. Januar',
    tidspunkt: '23. Januar · 19:00',
    tekst: 'Oplev et udvalg af japanske film over tre dage i en unik stemning — med gallapremiere, japansk buffet, kampkunstopvisning og anime filmfest.',
    billede: '/events/japanske_dage.jpg',
    link: '/events/japanske_dage'
  },
  {
    id: 2,
    titel: 'Dirch Passer 100 år',
    dato: '14. Februar',
    tidspunkt: '14. Februar · 19:00',
    tekst: 'En ægte dansk folkekomedie-klassiker fyldt med charme og brede smil. Fejr 100-året for Danmarks mest elskede komiker på det store lærred.',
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

useSeoMeta({
  title: 'Events — Palads Teatret',
})
</script>

<style scoped>
.events-side {
  min-height: 100vh;
  color: #ffffff;
}

/* ── Header ── */
.events-header {
  padding: 3rem 0 2rem;
  border-bottom: 1px solid #2a2838;
  margin-bottom: 3rem;
}

.events-header__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 1rem;
}

.events-header__tekst {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  max-width: 600px;
}

/* ── Grid ── */
.events-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 4rem;
}

.event__kort {
  flex: 1 1 calc(33.333% - 1rem);
  background: #1f1d2e;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  text-decoration: none;
  border: 1px solid rgba(233, 197, 136, 0.1);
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
  color: #ffffff;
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
  align-self: flex-start;
  transition: background 0.2s, color 0.2s;
}

.event__link:hover {
  background: transparent;
  color: #E9C588;
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .event__kort {
    flex: 1 1 calc(50% - 0.75rem);
  }
}

@media (max-width: 540px) {
  .event__kort {
    flex: 1 1 100%;
  }
}
</style>