<template>
  <div class="betingelser-side">
    <section class="betingelser wrapper">
      <h1 class="betingelser__titel">Handelsbetingelser</h1>

      <div class="betingelser__indhold">
        <h2 class="betingelser__overskrift">Aftaleindgåelsen</h2>
        <p>Handelsbetingelserne er underlagt dansk rets almindelige regler. Betingelserne er først bindende for begge parter, når biografen har registreret betalingen (omtales herefter som sælger).</p>

        <h2 class="betingelser__overskrift">Levering</h2>
        <p>Billetter og gavekort omtales herefter generelt som varen. Når køb af varen er bekræftet af sælger via hjemmesiden og/eller via e-mail, vil varen både være e-mailet til køber ligesom varen ligeledes vil kunne afhentes hos sælger.</p>

        <h2 class="betingelser__overskrift">Gyldighed</h2>
        <p>Varen er gyldig for ihændehaver. Sælger kan ikke drages til ansvar for misbrug af varen.</p>

        <h2 class="betingelser__overskrift">Online betaling</h2>
        <p>Beløbet hæves på din konto, når varen er fremsendt pr. e-mail og/eller udskrevet hos sælger. Al kommunikation, vedrørende betaling, foregår krypteret. Der er således ikke andre, der kan se dine kortoplysninger, ligesom sælger ejheller ser og/eller gemmer dine kortoplysninger.</p>

        <h2 class="betingelser__overskrift">Refundering</h2>
        <p>Som udgangspunkt refunderes købte billetter kun ved aflysning af pågældende forestilling. Såfremt varen bortkommer, kan ny rekvireres ved personlig henvendelse hos sælger. Varen udleveres kun mod forevisning af gyldig billedlegitimation samt oplysninger om hvilket telefonnummer og e-mail adresse, der er opgivet ved købet.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Handelsbetingelser — Palads Teatret',
})
</script>

<style scoped>
.betingelser-side {
  min-height: 100vh;
  color: #ffffff;
}

.betingelser {
  padding: 3rem 0 5rem;
  max-width: 720px;
}

.betingelser__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #2a2838;
}

.betingelser__indhold {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.betingelser__overskrift {
  font-size: 1rem;
  color: #E9C588;
  font-weight: 600;
  margin-top: 1.5rem;
}

.betingelser__indhold p {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
}
</style>