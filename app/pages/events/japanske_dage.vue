<template>
  <div class="event-side">

    <!-- Breadcrumb -->
    <nav class="breadcrumb wrapper">
      <NuxtLink to="/">Forside</NuxtLink>
      <span>›</span>
      <NuxtLink to="/events">Events</NuxtLink>
      <span>›</span>
      <span>Japanske Dage</span>
    </nav>

    <!-- Hero sektion -->
    <section class="event-hero wrapper">
      <div class="event-hero__billede-wrapper">
        <img src="/events/japanske_dage.jpg" alt="Japanske Dage 2026" class="event-hero__billede" />
      </div>

      <div class="event-hero__info">
        <span class="event-hero__tag">EVENT</span>
        <h1 class="event-hero__titel">Japanske Dage 2026</h1>

        <div class="event-hero__meta">
          <span class="event-hero__meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
            23. - 25. Januar 2026
          </span>
          <span class="event-hero__meta-divider">|</span>
          <span class="event-hero__meta-item">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            Det Ny Palads Teatret
          </span>
        </div>

        <p class="event-hero__tekst">
          Kære filmfans — Japanske Dage 2026 er lige rundt om hjørnet! Traditionen tro byder
          vi på en spændende gallapremiere med udsøgte japanske specialiteter, og et program
          pakket med animerede fristelser. Velkommen / Irasshaimase!
        </p>

        <hr class="event-hero__divider" />

        <div class="event-hero__del">
          <span class="event-hero__del-label">Del eventet</span>
          <div class="event-hero__del-ikoner">
            <a href="https://www.facebook.com/sharer/sharer.php?u=" target="_blank" class="event-hero__del-ikon" aria-label="Del på Facebook">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="mailto:?subject=Japanske Dage 2026&body=" class="event-hero__del-ikon" aria-label="Del via mail">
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

        <div class="event-blok">
          <h3 class="event-blok__titel">Gallapremiere — Scarlet</h3>
          <p class="event-blok__dato">Fredag den 23. Januar</p>
          <p>Aftenen starter med en japansk buffet kreeret af Essensgaarden kl. 19:00, efterfulgt af gallapremiere på Mamoru Hosodas <em>Scarlet</em> kl. 20:00.</p>
          <p>Billetten koster 429,- og indeholder film, japansk buffet og 1 japansk øl eller sodavand — samt mulighed for at smage japansk risvin i vores sakébar i loungen.</p>
          <a href="https://www.palads-teatret.dk/order_movie_ticket/17127" target="_blank" class="event-indhold__billet-btn">
            Køb galla-billetter her →
          </a>
        </div>

        <div class="event-blok">
          <h3 class="event-blok__titel">Opvisning i japansk kampkunst</h3>
          <p class="event-blok__dato">Lørdag 24. Januar kl. 14:00 — Sal 1</p>
          <p>Oplev en demonstration af japansk kampkunst, når Frederikshavn Budoklub viser hvorfor de gamle traditionelle stilarter har vundet sportshjerter i hele verden.</p>
          <p>Ingen tilmelding nødvendig — gratis at deltage. Bare mød op i biografen og find en plads i Sal 1 når vi åbner dørene ca. 13:45.</p>
        </div>

        <div class="event-blok">
          <h3 class="event-blok__titel">Anime Filmfest</h3>
          <div class="event-program">
            <div class="event-program__dag">
              <span class="event-program__dag-navn">Fredag</span>
              <ul>
                <li>Toto-Chan: Den Lille Pige i Vinduet <span>(org. tale)</span></li>
              </ul>
            </div>
            <div class="event-program__dag">
              <span class="event-program__dag-navn">Lørdag</span>
              <ul>
                <li>Min Nabo Tottoro <span>(dk tale)</span></li>
                <li>Demon Slayer: Infinity Castle <span>(org. tale)</span></li>
                <li>Toto-Chan: Den Lille Pige i Vinduet <span>(org. tale)</span></li>
                <li>Prinsesse Mononoke 4K <span>(org. tale)</span></li>
                <li>Angel's Egg</li>
              </ul>
            </div>
            <div class="event-program__dag">
              <span class="event-program__dag-navn">Søndag</span>
              <ul>
                <li>Det Levende Slot <span>(dk tale)</span></li>
                <li>Toto-Chan: Den Lille Pige i Vinduet <span>(dk tale)</span></li>
                <li>Chainsaw Man: The Movie ReZe Arc</li>
                <li>Jujutsu Kaisen: Execution</li>
                <li>Angel's Egg</li>
              </ul>
            </div>
          </div>
        </div>

        <div class="event-blok">
          <h3 class="event-blok__titel">Den Japanske Forbindelse</h3>
          <p>Frederikshavn har en særlig forbindelse til Japan. Den 10. februar 1957 sprang en maskinmester på Ellen Mærsk i vandet ud for Japans kyst for at redde besætningen på et japansk fartøj i havsnød.</p>
          <p>Den mand var Johannes Knudsen fra Frederikshavn. Hans modige heltemod rørte befolkningen i Wakayama provinsen så dybt, at de den dag i dag fortsat ærer hans minde — og knyttede dermed varige bånd mellem Wakayama og Frederikshavn.</p>
          <p>Hele weekenden kan du nyde synet af smukke Bonsai-træer venligst udlånt af Bangsbo Botanisk Have.</p>
        </div>
      </div>

      <aside class="event-indhold__praktisk">
        <h3 class="event-indhold__praktisk-titel">Praktisk info</h3>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
          <div>
            <strong>Dato</strong>
            <span>23. – 25. Januar 2026</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <div>
            <strong>Gallapremiere</strong>
            <span>Fre. 23. Jan · Buffet 19:00 / Film 20:00</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>
          <div>
            <strong>Kampkunst</strong>
            <span>Lør. 24. Jan · 14:00 i Sal 1</span>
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
            <span>Galla 429,- · Kampkunst gratis · Film: alm. billetpris</span>
          </div>
        </div>

        <div class="event-indhold__praktisk-item">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/></svg>
          <div>
            <strong>Tilmelding</strong>
            <span>Kun til gallapremieren</span>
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

        <NuxtLink to="/events/dirch_100_aar" class="flere-events__kort">
          <div class="flere-events__billede-wrapper">
            <img src="/events/dirch_100_aar.jpg" alt="Dirch Passer 100 år" class="flere-events__billede" />
          </div>
          <div class="flere-events__info">
            <span class="flere-events__dato">FRE. 14. FEBRUAR</span>
            <h3 class="flere-events__navn">Dirch Passer 100 år</h3>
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
  margin-bottom: 2rem;
}

.event-blok {
  margin-bottom: 2.5rem;
  padding-bottom: 2.5rem;
  border-bottom: 1px solid #2a2838;
}

.event-blok:last-child {
  border-bottom: none;
}

.event-blok__titel {
  font-size: 1.1rem;
  color: #E9C588;
  font-weight: 600;
  margin-bottom: 0.4rem;
}

.event-blok__dato {
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #E9C588;
  margin-bottom: 1rem;
  text-transform: uppercase;
  opacity: 0.7;
}

.event-blok p {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  margin-bottom: 0.75rem;
}

.event-program {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  margin-top: 1rem;
}

.event-program__dag-navn {
  display: block;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #E9C588;
  margin-bottom: 0.5rem;
}

.event-program ul {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}

.event-program li {
  font-size: 14px;
  color: #ffffff;
  padding-left: 1rem;
  position: relative;
}

.event-program li::before {
  content: '–';
  position: absolute;
  left: 0;
  color: #3a3748;
}

.event-program li span {
  color: #9e9589;
  font-size: 12px;
}

.event-indhold__billet-btn {
  display: inline-block;
  margin-top: 1rem;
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
  color: #1a1825;
  text-decoration: none;
  background: #E9C588;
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