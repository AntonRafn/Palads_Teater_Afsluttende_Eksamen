<template>
  <div class="persondata-side">
    <section class="persondata wrapper">
      <h1 class="persondata__titel">Persondata</h1>

      <div class="persondata__indhold">
        <h2 class="persondata__overskrift">Hvad registrerer vi?</h2>
        <p>I forbindelse med bestilling og køb her på hjemmesiden registrerer biografen følgende data: navn, e-mailadresse, telefonnummer samt oplysninger om hvilke billetter og evt. tilvalgsvarer der er bestilt eller købt.</p>

        <h2 class="persondata__overskrift">Formål</h2>
        <p>Formålet med registreringen er at kunne levere de bestilte og købte varer og ydelser. Endvidere vil ordredata indgå i almindelig statistikudarbejdelse.</p>

        <h2 class="persondata__overskrift">Opbevaring</h2>
        <p>Data gemmes i en periode på op til 5 år. Herefter anonymiseres data. Medlemmer af loyalitetsprogrammer og nyhedsbrevsmodtagere anonymiseres ikke før pågældende medlemsskab ophører eller nyhedsbrevsmodtagelsen afmeldes.</p>

        <h2 class="persondata__overskrift">Sletning</h2>
        <p>Ved anmodning om sletning af vores registreringer vil anmodningen inden for en kalenderuge efterkommes i form af en anonymisering af data. Ikke anonymiserede sikkerhedskopier af data vil eksistere i en periode op til 90 dage efter at anmodningen er efterkommet.</p>
      </div>
    </section>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Persondata — Palads Teatret',
})
</script>

<style scoped>
.persondata-side {
  min-height: 100vh;
  color: #ffffff;
}

.persondata {
  padding: 3rem 0 5rem;
  max-width: 720px;
}

.persondata__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
  margin-bottom: 3rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid #2a2838;
}

.persondata__indhold {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.persondata__overskrift {
  font-size: 1rem;
  color: #E9C588;
  font-weight: 600;
  margin-top: 1.5rem;
}

.persondata__indhold p {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
}
</style>