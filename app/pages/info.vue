<template>
  <div class="info-side">

    <section class="info-hero">
      <h1 class="info-hero__titel">Information</h1>
    </section>

    <div class="info-indhold">

      <article class="info-sektion">
        <h2 class="info-sektion__titel">Parkering & Ankomst</h2>
        <p class="info-sektion__tekst">
          Palads Teatret er beliggende på Ørnevej 6A, 9900 Frederikshavn. 
          Der er gratis parkering ved biografen. Kom gerne i god tid før forestillingen begynder.
        </p>
      </article>

      <article class="info-sektion">
        <h2 class="info-sektion__titel">Tilgængelighed</h2>
        <p class="info-sektion__tekst">
          Palads Teatret er tilgængeligt for kørestolsbrugere. 
          Kontakt os venligst på forhånd hvis du har særlige behov, så vi kan sikre den bedste oplevelse.
        </p>
      </article>

      <article class="info-sektion">
        <h2 class="info-sektion__titel">Gavekort</h2>
        <p class="info-sektion__tekst">
          Giv en biografoplevelse i gave. Vores gavekort kan købes i kassen og bruges til billetter og kioskindkøb.
        </p>
      </article>

      <article class="info-sektion">
        <h2 class="info-sektion__titel">SeniorBio</h2>
        <p class="info-sektion__tekst">
          Hver onsdag formiddag viser vi udvalgte film til seniorpriser. 
          Hyggelig stemning, god lyd og plads til at tage det i sit eget tempo.
        </p>
      </article>

      <article class="info-sektion">
        <h2 class="info-sektion__titel">Afbestilling & Ændring</h2>
        <p class="info-sektion__tekst">
          Billetter kan ikke refunderes men kan ændres indtil forestillingens start. 
          Kontakt os på info@palads-teatret.dk eller ring på 98 42 11 89.
        </p>
      </article>

      <article class="info-sektion">
        <h2 class="info-sektion__titel">Lyden</h2>
        <p class="info-sektion__tekst">
          Palads Teatret har investeret i state of the art lydanlæg der sikrer en fuldendt biografoplevelse. 
          Vores anlæg er kalibreret til at give den bedste lydoplevelse uanset hvor i salen du sidder.
        </p>
      </article>

      <article class="info-sektion info-sektion--kontakt">
        <h2 class="info-sektion__titel">Kontakt</h2>
        <p class="info-sektion__tekst">Ørnevej 6A, 9900 Frederikshavn</p>
        <a href="tel:98421189" class="info-link">98 42 11 89</a>
        <a href="mailto:info@palads-teatret.dk" class="info-link">info@palads-teatret.dk</a>
      </article>

    </div>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Information — Palads Teatret',
})
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Jost:wght@300;400;500&display=swap');

.info-side {
  background: #1a1825;
  min-height: 100vh;
  color: #ffffff;
}

.info-hero {
  padding: 5rem 4rem 3rem;
  border-bottom: 0.5px solid #2a2838;
}

.info-hero__titel {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  color: #ffffff;
}

.info-indhold {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 0;
  padding: 0 4rem;
}

.info-sektion {
  padding: 2.5rem 0;
  border-bottom: 0.5px solid #2a2838;
  padding-right: 3rem;
}

.info-sektion:nth-child(even) {
  padding-left: 3rem;
  padding-right: 0;
  border-left: 0.5px solid #2a2838;
}

.info-sektion__titel {
  font-family: 'Playfair Display', serif;
  font-size: 1.2rem;
  color: #E9C588;
  margin-bottom: 0.75rem;
}

.info-sektion__tekst {
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  line-height: 1.8;
  color: #ffffff;
}

.info-link {
  display: block;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  color: #E9C588;
  text-decoration: none;
  margin-top: 0.5rem;
}

.info-link:hover {
  text-decoration: underline;
}


</style>