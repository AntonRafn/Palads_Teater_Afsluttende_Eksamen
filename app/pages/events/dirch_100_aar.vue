<template>
  <div class="event-side">

    <!-- Breadcrumb -->
    <nav class="breadcrumb wrapper">
      <NuxtLink to="/">Forside</NuxtLink>
      <span>›</span>
      <NuxtLink to="/events">Events</NuxtLink>
      <span>›</span>
      <span>Dirch Passer 100 år</span>
    </nav>

    <!-- Hero sektion -->
    <section class="event-hero wrapper">
      <div class="event-hero__billede-wrapper">
        <img src="/events/dirch_100_aar.jpg" alt="Dirch Passer 100 år" class="event-hero__billede" />
      </div>

      <div class="event-hero__info">
        <span class="event-hero__tag">EVENT</span>
        <h1 class="event-hero__titel">Dirch Passer 100 år</h1>

        <div class="event-hero__meta">
          <span class="event-hero__meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            Fredag den 14. Februar 2025
          </span>
          <span class="event-hero__meta-divider">|</span>
          <span class="event-hero__meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
            19:00
          </span>
          <span class="event-hero__meta-divider">|</span>
          <span class="event-hero__meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Det Ny Palads Teatret
          </span>
        </div>

        <p class="event-hero__tekst">
          Fejr 100-året for Danmarks mest elskede komiker med en aften fyldt med latter,
          nostalgi og folkekomedie i absolut topklasse. En uforglemmelig hyldest til
          Dirch Passer — charmen der aldrig bliver gammel.
        </p>

        <hr class="event-hero__divider" />

        <div class="event-hero__del">
          <span class="event-hero__del-label">Del eventet</span>
          <div class="event-hero__del-ikoner">
            <a href="https://www.facebook.com/sharer/sharer.php?u=" target="_blank" class="event-hero__del-ikon" aria-label="Del på Facebook">
              <i class="ti ti-brand-facebook"></i>
            </a>
            <a href="mailto:?subject=Dirch Passer 100 år&body=" class="event-hero__del-ikon" aria-label="Del via mail">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Om eventet + Praktisk info -->
    <section class="event-indhold wrapper">
      <div class="event-indhold__om">
        <h2 class="event-indhold__overskrift">Om eventet</h2>
        <p>
          Den 14. februar 1926 kom en af Danmarks absolutte folkehelte til verden. Dirch Passer
          var ikke blot en komiker — han var en institution, et smil der gik på tværs af
          generationer og en stemme der stadig får danskerne til at grine den dag i dag.
        </p>
        <p>
          I anledning af 100-året for hans fødsel inviterer Det Ny Palads Teatret til en
          særlig filmaften hvor vi hylder manden, myten og latteren. Vi viser en af hans
          mest elskede komedier på det store lærred — præcis som det skal opleves.
        </p>
        <p>
          Kom tidligt og nyd stemningen i foyeren inden forestillingen går i gang.
          En aften der garanteret vil sætte et smil på læben — ligesom Dirch altid gjorde.
        </p>

        <a href="#" class="event-indhold__billet-btn">
          Bestil billetter her →
        </a>
      </div>

      <aside class="event-indhold__praktisk">
        <h3 class="event-indhold__praktisk-titel">Praktisk info</h3>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <div>
            <strong>Dato</strong>
            <span>Fredag den 14. Februar 2025</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <div>
            <strong>Tid</strong>
            <span>19:00 (døre åbner 18:30)</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
          <div>
            <strong>Sted</strong>
            <span>Det Ny Palads Teatret, Frederikshavn</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><polyline points="20 12 20 22 4 22 4 12"/><rect x="2" y="7" width="20" height="5"/><path d="M12 22V7"/><path d="M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7z"/><path d="M12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z"/></svg>
          <div>
            <strong>Pris</strong>
            <span>Almindelig billetpris</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <div>
            <strong>Tilmelding</strong>
            <span>Ikke nødvendigt – bare mød op</span>
          </div>
        </div>
      </aside>
    </section>

    <!-- Flere events -->
    <section class="flere-events wrapper">
      <h2 class="flere-events__titel">Flere events</h2>
      <div class="flere-events__liste">

        <NuxtLink to="/events/senior_bio" class="flere-events__kort">
          <div class="flere-events__billede-wrapper">
            <img src="/events/senior_bio.png" alt="SeniorBio" class="flere-events__billede" />
          </div>
          <div class="flere-events__info">
            <span class="flere-events__dato">TORS. 11. JUNI</span>
            <h3 class="flere-events__navn">SeniorBio</h3>
          </div>
        </NuxtLink>

        <NuxtLink to="/events/japanske_dage" class="flere-events__kort">
          <div class="flere-events__billede-wrapper">
            <img src="/events/japanske_dage.jpg" alt="Japanske dage" class="flere-events__billede" />
          </div>
          <div class="flere-events__info">
            <span class="flere-events__dato">LØR. 23. JANUAR</span>
            <h3 class="flere-events__navn">Japanske dage</h3>
          </div>
        </NuxtLink>

        <NuxtLink to="/events" class="flere-events__se-alle">
          SE ALLE EVENTS →
        </NuxtLink>

      </div>
    </section>

  </div>
</template>

<script setup>
// Statisk side – ingen API
</script>

<style scoped>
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

.event-hero {
  display: flex;
  gap: 4rem;
  padding: 2rem 0 4rem;
  align-items: flex-start;
}

.event-hero__billede-wrapper {
  flex: 0 0 45%;
}

.event-hero__billede {
  width: 100%;
  aspect-ratio: 4 / 3;
  object-fit: cover;
  display: block;
}

.event-hero__info {
  flex: 1;
  min-width: 0;
}

.event-hero__tag {
  display: inline-block;
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  color: #9e9589;
  border: 1px solid #3a3748;
  padding: 0.25rem 0.75rem;
  margin-bottom: 1.25rem;
}

.event-hero__titel {
  font-size: 3rem;
  color: #E9C588;
  font-weight: 700;
  line-height: 1.1;
  margin-bottom: 1.25rem;
}

.event-hero__meta {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-bottom: 1.5rem;
}

.event-hero__meta-item {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  font-size: 13px;
  color: #ffffff;
}

.event-hero__meta-divider {
  color: #3a3748;
}

.event-hero__tekst {
  font-size: 15px;
  line-height: 1.75;
  color: #ffffff;
  margin-bottom: 2rem;
}

.event-hero__divider {
  border: none;
  border-top: 1px solid #2a2838;
  margin-bottom: 1.5rem;
}

.event-hero__del {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.event-hero__del-label {
  font-size: 13px;
  color: #9e9589;
}

.event-hero__del-ikoner {
  display: flex;
  gap: 0.5rem;
}

.event-hero__del-ikon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 38px;
  height: 38px;
  border: 1px solid #2a2838;
  color: #ffffff;
  text-decoration: none;
  transition: border-color 0.2s, color 0.2s;
  font-size: 18px;
}

.event-hero__del-ikon:hover {
  border-color: #E9C588;
  color: #E9C588;
}

.event-indhold {
  display: flex;
  gap: 4rem;
  padding: 4rem 0;
  align-items: flex-start;
  border-top: 1px solid #2a2838;
}

.event-indhold__om {
  flex: 1;
  min-width: 0;
}

.event-indhold__overskrift {
  font-size: 1.6rem;
  color: #E9C588;
  margin-bottom: 1.5rem;
}

.event-indhold__om p {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  margin-bottom: 1rem;
}

.event-indhold__billet-btn {
  display: inline-block;
  margin-top: 1.5rem;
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

.event-indhold__billet-btn:hover {
  background: transparent;
  color: #E9C588;
}

.event-indhold__praktisk {
  flex: 0 0 320px;
  background: #1f1d2e;
  padding: 2rem;
}

.event-indhold__praktisk-titel {
  font-size: 1.1rem;
  color: #E9C588;
  font-weight: 600;
  margin-bottom: 1.5rem;
  padding-bottom: 1rem;
  border-bottom: 1px solid #2a2838;
}

.event-indhold__praktisk-item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
  padding: 1rem 0;
  border-bottom: 1px solid #2a2838;
  color: #E9C588;
}

.event-indhold__praktisk-item:last-child {
  border-bottom: none;
}

.event-indhold__praktisk-item div {
  display: flex;
  flex-direction: column;
  gap: 0.2rem;
}

.event-indhold__praktisk-item strong {
  font-size: 13px;
  font-weight: 600;
  color: #ffffff;
}

.event-indhold__praktisk-item span {
  font-size: 13px;
  color: #9e9589;
}

.flere-events {
  padding: 4rem 0;
  border-top: 1px solid #2a2838;
}

.flere-events__titel {
  font-size: 1.6rem;
  color: #E9C588;
  margin-bottom: 2rem;
}

.flere-events__liste {
  display: flex;
  gap: 1.5rem;
  align-items: flex-start;
}

.flere-events__kort {
  flex: 1;
  text-decoration: none;
  display: block;
  background: #1f1d2e;
  overflow: hidden;
  transition: opacity 0.2s;
}

.flere-events__kort:hover {
  opacity: 0.85;
}

.flere-events__billede-wrapper {
  overflow: hidden;
}

.flere-events__billede {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
  transition: transform 0.3s;
}

.flere-events__kort:hover .flere-events__billede {
  transform: scale(1.03);
}

.flere-events__info {
  padding: 1rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.flere-events__dato {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.1em;
  color: #E9C588;
}

.flere-events__navn {
  font-size: 1rem;
  color: #ffffff;
  font-weight: 500;
}

.flere-events__se-alle {
  align-self: flex-end;
  white-space: nowrap;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.12em;
  background: #E9C588;
  color: #1a1825;
  text-decoration: none;
  border: 1px solid #E9C588;
  padding: 0.75rem 1.25rem;
  transition: background 0.2s, color 0.2s;
}

.flere-events__se-alle:hover {
  background: transparent;
  color: #E9C588;
}

@media (max-width: 900px) {
  .event-hero {
    flex-direction: column;
    gap: 2rem;
  }

  .event-hero__billede-wrapper {
    flex: none;
    width: 100%;
  }

  .event-hero__titel {
    font-size: 2rem;
  }

  .event-indhold {
    flex-direction: column;
    gap: 2rem;
  }

  .event-indhold__praktisk {
    flex: none;
    width: 100%;
  }

  .flere-events__liste {
    flex-wrap: wrap;
  }

  .flere-events__se-alle {
    align-self: flex-start;
  }
}
</style>