<template>
  <div class="cookies-side">
    <section class="cookies wrapper">
      <h1 class="cookies__titel">Cookies</h1>

      <div class="cookies__indhold">
        <p>Jf. bekendtgørelse nr. 1148 fra Erhvervsministeriet skal der oplyses om brugen af cookies på hjemmesider. Cookie er engelsk og betyder 'småkage'. I denne forbindelse referer begrebet 'cookies' imidlertid til små filer med information der gemmes på din computer/tablet/smartphone når du besøger de fleste hjemmesider — blandt andre hjemmesiden her.</p>

        <h2 class="cookies__overskrift">Hvad bruger vi cookies til?</h2>
        <p>Brugen af cookies på hjemmesider har forskellige formål. På hjemmesiden her bruger vi cookies til:</p>
        <ul class="cookies__liste">
          <li>At muliggøre funktioner som bestilling og køb — holde styr på de forskellige samtidige gæsters bestillinger så de ikke blandes sammen.</li>
          <li>At forbedre brugeroplevelsen — huske indtastede brugerinformationer som e-mailadresse, så indtastninger kan forudfyldes og auto-login muliggøres.</li>
          <li>At indsamle statistik via Google Analytics.</li>
        </ul>

        <h2 class="cookies__overskrift">Sådan administrerer du cookies</h2>
        <p>Du kan i din browser blokere for brugen af cookies — og du kan slette de cookies der allerede er gemt på din computer. Vær opmærksom på at blokerer du for brugen af cookies, vil hjemmesiden ikke kunne fungere som tiltænkt.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Cookies — Palads Teatret',
})
</script>

<style scoped>
.cookies-side {
  min-height: 100vh;
  color: #ffffff;
}

.cookies {
  padding: 3rem 0 5rem;
  max-width: 720px;
}

.cookies__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #2a2838;
}

.cookies__indhold {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.cookies__overskrift {
  font-size: 1rem;
  color: #E9C588;
  font-weight: 600;
  margin-top: 1.5rem;
}

.cookies__indhold p {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
}

.cookies__liste {
  padding-left: 1.25rem;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
}

.cookies__liste li {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
}


</style>