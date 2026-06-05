<template>
  <div class="kiosk-side">

    <section class="kiosk-header wrapper">
      <h1 class="kiosk-header__titel">Kiosken</h1>
      <p class="kiosk-header__tekst">Forkæl dig selv inden filmen starter. I vores kiosk finder du alt fra klassiske popcorn og sodavand til snacks, slik og iskoldt fadøl. Vi tager nydelse seriøst — og det gælder også kiosken.</p>
    </section>

    <section class="kiosk-grid wrapper">

      <article class="kiosk-kort">
        <div class="kiosk-kort__billede-wrapper">
          <img src="/kiosk/mellem_menu_v6.jpg" alt="Mellem Menu" class="kiosk-kort__billede" />
        </div>
        <div class="kiosk-kort__info">
          <h2 class="kiosk-kort__titel">Mellem Menu</h2>
          <p class="kiosk-kort__indhold">0,5l Sodavand · 3,8l Popcorn</p>
          <p class="kiosk-kort__tekst">Den perfekte kombination til en god film. Klassisk og letbenet — nok til at nyde hele oplevelsen uden at gå glip af en scene.</p>
        </div>
      </article>

      <article class="kiosk-kort">
        <div class="kiosk-kort__billede-wrapper">
          <img src="/kiosk/stormenu_v1.jpg" alt="Stor Menu" class="kiosk-kort__billede" />
        </div>
        <div class="kiosk-kort__info">
          <h2 class="kiosk-kort__titel">Stor Menu</h2>
          <p class="kiosk-kort__indhold">0,75l Sodavand · 5,0l Popcorn</p>
          <p class="kiosk-kort__tekst">Til dig der vil have det hele. Mere popcorn, mere sodavand — mere film. Ideel til de lange biografoplevelser på vores Premium Large Format lærred.</p>
        </div>
      </article>

      <article class="kiosk-kort">
        <div class="kiosk-kort__billede-wrapper">
          <img src="/kiosk/dele_menu_v1.jpg" alt="Dele Menu" class="kiosk-kort__billede" />
        </div>
        <div class="kiosk-kort__info">
          <h2 class="kiosk-kort__titel">Dele Menu</h2>
          <p class="kiosk-kort__indhold">2 × 0,5l Sodavand · 5,0l Popcorn</p>
          <p class="kiosk-kort__tekst">Film smager bedst i godt selskab. Del en stor portion popcorn og to kolde sodavand med din sidemand — den ultimative biografoplevelse for to.</p>
        </div>
      </article>

      <article class="kiosk-kort">
        <div class="kiosk-kort__billede-wrapper">
          <img src="/kiosk/smag_mere_menu_v1.jpg" alt="Smag Mere Menu" class="kiosk-kort__billede" />
        </div>
        <div class="kiosk-kort__info">
          <h2 class="kiosk-kort__titel">Smag Mere Menu</h2>
          <p class="kiosk-kort__indhold">0,5l Sodavand · Stor Box Popcorn & Bacon Snacks</p>
          <p class="kiosk-kort__tekst">Til den eventyrlystne filmgæst. Kombiner klassiske popcorn med sprøde bacon snacks og tag smagsoplevelsen til næste niveau.</p>
        </div>
      </article>

    </section>

    <!-- Fadøl fremhævet -->
    <section class="fadoel wrapper">
      <div class="fadoel__billede-wrapper">
        <img src="/kiosk/fadoel_v1.jpg" alt="Fadøl" class="fadoel__billede" />
      </div>
      <div class="fadoel__info">
        <span class="fadoel__tag">Specialitet</span>
        <h2 class="fadoel__titel">Fadøl</h2>
        <p class="fadoel__indhold">0,4l — Velskænket og iskoldt i afkølede glas</p>
        <p class="fadoel__tekst">Hos Det Ny Palads Teatret serverer vi fadøl i afkølede glas — fordi detaljen gør forskellen. Sæt dig godt til rette, tag en slurk og lad filmen tage over.</p>
      </div>
    </section>

  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Kiosken — Palads Teatret',
})
</script>

<style scoped>
.kiosk-side {
  min-height: 100vh;
  color: #ffffff;
}

/* ── Header ── */
.kiosk-header {
  padding: 3rem 0 2rem;
  border-bottom: 1px solid #2a2838;
  margin-bottom: 3rem;
}

.kiosk-header__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 1rem;
}

.kiosk-header__tekst {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  max-width: 600px;
}

/* ── Grid ── */
.kiosk-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.5rem;
  padding-bottom: 3rem;
}

.kiosk-kort {
  flex: 1 1 calc(50% - 0.75rem);
  background: #1f1d2e;
  border: 1px solid rgba(233, 197, 136, 0.1);
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.kiosk-kort__billede-wrapper {
  overflow: hidden;
}

.kiosk-kort__billede {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.kiosk-kort__info {
  padding: 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}

.kiosk-kort__titel {
  font-size: 1.2rem;
  color: #E9C588;
  font-weight: 700;
}

.kiosk-kort__indhold {
  font-size: 12px;
  color: #E9C588;
  letter-spacing: 0.05em;
  opacity: 0.7;
}

.kiosk-kort__tekst {
  font-size: 14px;
  line-height: 1.7;
  color: #ffffff;
  margin-top: 0.25rem;
}

/* ── Fadøl fremhævet ── */
.fadoel {
  display: flex;
  gap: 4rem;
  align-items: center;
  padding-bottom: 4rem;
  border-top: 1px solid #2a2838;
  padding-top: 3rem;
}

.fadoel__billede-wrapper {
  flex: 0 0 50%;
  overflow: hidden;
}

.fadoel__billede {
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
  display: block;
}

.fadoel__info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.fadoel__tag {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #E9C588;
  border: 1px solid rgba(233, 197, 136, 0.3);
  padding: 0.25rem 0.75rem;
  align-self: flex-start;
}

.fadoel__titel {
  font-size: 2rem;
  color: #E9C588;
  font-weight: 700;
}

.fadoel__indhold {
  font-size: 13px;
  color: #E9C588;
  opacity: 0.7;
  letter-spacing: 0.05em;
}

.fadoel__tekst {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
}

/* ── Responsive ── */
@media (max-width: 768px) {
  .kiosk-kort {
    flex: 1 1 100%;
  }

  .fadoel {
    flex-direction: column;
    gap: 2rem;
  }

  .fadoel__billede-wrapper {
    flex: none;
    width: 100%;
  }
}
</style>