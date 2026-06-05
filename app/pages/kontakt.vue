<template>
  <div class="kontakt-side">

    <section class="kontakt-hero">
      <h1 class="kontakt-hero__titel">Kontakt</h1>
    </section>

    <div class="kontakt-indhold">

      <!-- KONTAKTINFO -->
      <div class="kontakt-info">
        <h2 class="kontakt-info__titel">Find os</h2>
        <p class="kontakt-info__tekst">Ørnevej 6A<br>9900 Frederikshavn</p>
        <a href="tel:98421189" class="kontakt-link">98 42 11 89</a>
        <a href="mailto:info@palads-teatret.dk" class="kontakt-link">info@palads-teatret.dk</a>

        <h2 class="kontakt-info__titel" style="margin-top: 2rem">Åbningstider</h2>
        <p class="kontakt-info__tekst">
          Kassen åbner 30 minutter før første forestilling.<br>
          Følg vores program for aktuelle spilletider.
        </p>
      </div>

      <!-- FORMULAR -->
      <div class="kontakt-formular">
        <h2 class="kontakt-formular__titel">Forespørgsel om privat forestilling</h2>
        <p class="kontakt-formular__beskrivelse">
          Ønsker du at booke en privat forestilling eller få vist en bestemt film? 
          Udfyld formularen og vi vender tilbage hurtigst muligt.
        </p>

        <div class="formular">
          <div class="formular__felt">
            <label class="formular__label">Navn</label>
            <input v-model="form.navn" type="text" class="formular__input" placeholder="Dit fulde navn" />
          </div>

          <div class="formular__felt">
            <label class="formular__label">Email</label>
            <input v-model="form.email" type="email" class="formular__input" placeholder="din@email.dk" />
          </div>

          <div class="formular__felt">
            <label class="formular__label">Telefon</label>
            <input v-model="form.telefon" type="tel" class="formular__input" placeholder="12 34 56 78" />
          </div>

          <div class="formular__felt">
            <label class="formular__label">Antal personer</label>
            <input v-model="form.antal" type="number" class="formular__input" placeholder="Ca. antal" />
          </div>

          <div class="formular__felt formular__felt--fuld">
            <label class="formular__label">Hvilken film eller type forestilling ønsker du?</label>
            <input v-model="form.film" type="text" class="formular__input" placeholder="F.eks. Inception, en klassiker, børnefilm..." />
          </div>

          <div class="formular__felt formular__felt--fuld">
            <label class="formular__label">Besked</label>
            <textarea v-model="form.besked" class="formular__textarea" placeholder="Fortæl os mere om hvad du ønsker..." />
          </div>

          <button class="formular__btn" @click="sendFormular">
            {{ sendt ? 'Besked sendt!' : 'Send forespørgsel' }}
          </button>
        </div>
      </div>

    </div>
  </div>
</template>

<script setup>
useSeoMeta({
  title: 'Kontakt — Palads Teatret',
})

const form = ref({
  navn: '',
  email: '',
  telefon: '',
  antal: '',
  film: '',
  besked: ''
})

const sendt = ref(false)

const sendFormular = async () => {
  // Mail-funktionalitet kommer her senere
  console.log('Formular sendt:', form.value)
  sendt.value = true
}
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Jost:wght@300;400;500&display=swap');



.kontakt-hero {
  padding: 5rem 4rem 3rem;
  border-bottom: 0.5px solid #2a2838;
}

.kontakt-hero__titel {
  font-family: 'Playfair Display', serif;
  font-size: 3rem;
  color: #E9C588;
}

.kontakt-indhold {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 4rem;
  padding: 4rem;
}

.kontakt-info__titel {
  font-family: 'Playfair Display', serif;
  font-size: 1.1rem;
  color: #E9C588;
  margin-bottom: 0.75rem;
}

.kontakt-info__tekst {
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  line-height: 1.8;
  color: #ffffff;
  margin-bottom: 0.5rem;
}

.kontakt-link {
  display: block;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  color: #E9C588;
  text-decoration: none;
  margin-bottom: 0.4rem;
}

.kontakt-link:hover { text-decoration: underline; }

.kontakt-formular__titel {
  font-family: 'Playfair Display', serif;
  font-size: 1.4rem;
  color: #E9C588;
  margin-bottom: 0.5rem;
}

.kontakt-formular__beskrivelse {
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  color: #ffffff;
  margin-bottom: 2rem;
  line-height: 1.7;
}

.formular {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
}

.formular__felt {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.formular__felt--fuld {
  grid-column: 1 / -1;
}

.formular__label {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  letter-spacing: 0.1em;
  text-transform: uppercase;
  color: #ffffff;
}

.formular__input,
.formular__textarea {
  background: #292733;
  border: 0.5px solid #3a3848;
  border-radius: 4px;
  padding: 0.75rem 1rem;
  color: #ffffff;
  font-family: 'Jost', sans-serif;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.formular__input:focus,
.formular__textarea:focus {
  border-color: #E9C588;
}

.formular__textarea {
  height: 120px;
  resize: vertical;
}

.formular__btn {
  grid-column: 1 / -1;
  border: 0.5px solid #E9C588;
  background: #E9C588;
  color: #1a1825;
  font-family: 'Jost', sans-serif;
  font-size: 12px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  padding: 1rem;
  border-radius: 3px;
  cursor: pointer;
  transition: background 0.2s, color 0.2s;
}

.formular__btn:hover {
  background: transparent;
  color: #E9C588;
}
</style>