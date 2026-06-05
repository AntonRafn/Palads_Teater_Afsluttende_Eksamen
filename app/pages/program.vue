<template>
  <div class="program">
  <PageHero billede="/biografen/det_store_lærred.jpg" alt="Det store lærred" />

    <!-- Header -->
   <section class="program__header wrapper">
  <h1 class="program__titel">Program</h1>
  <p class="program__brodtekst">Velkommen til Det Ny Palads Teatret — Nordjyllands nye filmtempel. Vi byder på Danmarks største cinemascope lærred, Dolby Atmos lydsystemer og premium seating på alle pladser. Vi tager nydelse seriøst.</p>
  </section>

    <!-- Filtre -->
    <section class="filtre wrapper">
      <!-- Dato-stribe -->
      <div class="dato__stribe">
        <button class="dato__nav" @click="scrollDatoer(-1)">‹</button>
        <div class="dato__liste" ref="datoListe">
          <button
            class="dato__knap"
            :class="{ aktiv: valgtDato === null }"
            @click="valgtDato = null"
          >
            <span class="dato__dag">ALLE</span>
            <span class="dato__nummer">Dage</span>
          </button>
          <button
            v-for="dato in datoer"
            :key="dato.iso"
            class="dato__knap"
            :class="{ aktiv: valgtDato === dato.iso }"
            @click="valgtDato = dato.iso"
          >
            <span class="dato__dag">{{ dato.dagNavn }}</span>
            <span class="dato__nummer">{{ dato.dagMåned }}</span>
          </button>
        </div>
        <button class="dato__nav" @click="scrollDatoer(1)">›</button>
      </div>

      <!-- Dropdown filtre -->
      <div class="filtre__dropdowns">
        <select v-model="valgtGenre" class="filtre__select">
          <option value="">Alle genrer</option>
          <option v-for="genre in alleGenrer" :key="genre" :value="genre">{{ genre }}</option>
        </select>

        <select v-model="valgtKategori" class="filtre__select">
          <option value="">Alle forestillinger</option>
          <option v-for="kat in alleKategorier" :key="kat" :value="kat">{{ kat }}</option>
        </select>

        <button v-if="harAktiveFiltre" class="filtre__nulstil" @click="nulstilFiltre">
          <i class="ti ti-x"></i> Nulstil filtre
        </button>
      </div>
    </section>

    <!-- Resultater -->
    <section class="resultater wrapper">
      <div v-if="pending" class="loading">Henter program...</div>

      <div v-else-if="filtreretFilm.length === 0" class="ingen-resultater">
        <i class="ti ti-mood-sad"></i>
        <p>Ingen forestillinger matcher dit filter.</p>
        <button @click="nulstilFiltre" class="filtre__nulstil">Nulstil filtre</button>
      </div>

      <div v-else class="film__liste">
        <div
          v-for="film in filtreretFilm"
          :key="film.id"
          class="film__raekke"
        >
          <!-- Plakat -->
          <NuxtLink :to="`/film/${film.id}`" class="film__plakat-link">
            <img :src="film.plakat" :alt="film.titel" class="film__plakat" />
          </NuxtLink>

          <!-- Info -->
          <div class="film__info">
            <NuxtLink :to="`/film/${film.id}`" class="film__titel-link">
              <h2 class="film__titel">{{ film.titel }}</h2>
            </NuxtLink>
            <div class="film__meta">
            <span v-if="film.genrer?.length" class="film__meta-item"><strong>Genre:</strong> {{ film.genrer.join(', ') }}</span>
            <span v-if="film.spilletid" class="film__meta-item"><strong>Spilletid:</strong> {{ film.spilletid }} min</span>
            <span v-if="film.censur" class="film__meta-item"><strong>Censur:</strong> {{ film.censur }}</span>
          </div>
            <a
              v-if="film.trailer || film.youtube"
              :href="film.youtube ? `https://www.youtube.com/watch?v=${film.youtube}` : film.trailer"
              target="_blank"
              class="film__trailer-btn"
            >
              <i class="ti ti-player-play"></i> Se trailer
            </a>
          </div>

          <!-- Forestillinger: enkelt dato -->
          <div v-if="valgtDato" class="film__forestillinger">
            <div
              v-for="forestilling in filtreretForestillinger(film)"
              :key="forestilling.id"
              class="forestilling"
            >
              <div class="forestilling__badges" v-if="forestilling.specialTitel || forestilling.kategori">
                <span class="forestilling__badge" v-if="forestilling.specialTitel">
                  {{ forestilling.specialTitel }}
                </span>
                <span class="forestilling__badge forestilling__badge--kategori" v-else-if="forestilling.kategori && forestilling.kategori !== 'NORMAL'">
                  {{ forestilling.kategori }}
                </span>
              </div>
              <a
                :href="forestilling.deeplink"
                target="_blank"
                class="ticket"
                :class="{ udsolgt: !forestilling.kanSaelges }"
              >
                <div class="ticket__body">
                  <div class="ticket__sal">{{ forestilling.sal }}</div>
                  <div class="ticket__tid">{{ formaterTid(forestilling.tidspunkt) }}</div>
                  <div class="ticket__punch-right"></div>
                </div>
                <div class="ticket__stub">
                  <span class="ticket__stub-text">Køb</span>
                  <div class="ticket__punch-left"></div>
                </div>
              </a>
            </div>
          </div>

          <!-- Forestillinger: alle dage grupperet -->
          <div v-else class="film__forestillinger film__forestillinger--grupperet">
            <div
              v-for="(gruppe, dato) in filtreretForestillingerGrupperet(film)"
              :key="dato"
              class="forestilling__gruppe"
            >
              <span class="forestilling__gruppe-dato">{{ formaterDato(dato) }}</span>
              <div class="forestilling__gruppe-tider">
                <div
                  v-for="forestilling in gruppe"
                  :key="forestilling.id"
                  class="forestilling"
                >
                  <span class="forestilling__badge" v-if="forestilling.specialTitel">
                    {{ forestilling.specialTitel }}
                  </span>
                  <a
                    :href="forestilling.deeplink"
                    target="_blank"
                    class="ticket"
                    :class="{ udsolgt: !forestilling.kanSaelges }"
                  >
                    <div class="ticket__body">
                      <div class="ticket__sal">{{ forestilling.sal }}</div>
                      <div class="ticket__tid">{{ formaterTid(forestilling.tidspunkt) }}</div>
                      <div class="ticket__punch-right"></div>
                    </div>
                    <div class="ticket__stub">
                      <span class="ticket__stub-text">Køb</span>
                      <div class="ticket__punch-left"></div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

  </div>
</template>

<script setup>
const { data, pending } = await useFetch('/api/film')

// ── Dato-stribe ──
const datoListe = ref(null)

const datoer = computed(() => {
  const dage = []
  const dagNavne = ['SØN', 'MAN', 'TIR', 'ONS', 'TOR', 'FRE', 'LØR']
  const måneder = ['JAN', 'FEB', 'MAR', 'APR', 'MAJ', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEC']

  for (let i = 0; i < 14; i++) {
    const d = new Date()
    d.setDate(d.getDate() + i)

    const år = d.getFullYear()
    const måned = String(d.getMonth() + 1).padStart(2, '0')
    const dag = String(d.getDate()).padStart(2, '0')
    const iso = `${år}-${måned}-${dag}`

    dage.push({
      iso,
      dagNavn: i === 0 ? 'I DAG' : dagNavne[d.getDay()],
      dagMåned: `${d.getDate()}. ${måneder[d.getMonth()]}`
    })
  }
  return dage
})

const valgtDato = ref(datoer.value[0].iso)

function scrollDatoer(retning) {
  if (datoListe.value) {
    datoListe.value.scrollBy({ left: retning * 150, behavior: 'smooth' })
  }
}

// ── Genre & kategori filtre ──
const valgtGenre = ref('')
const valgtKategori = ref('')

const alleGenrer = computed(() => {
  if (!data.value?.film) return []
  const genrer = new Set()
  data.value.film.forEach(f => f.genrer?.forEach(g => genrer.add(g)))
  return [...genrer].sort()
})

const alleKategorier = computed(() => {
  if (!data.value?.film) return []
  const kategorier = new Set()
  data.value.film.forEach(f =>
    f.forestillinger?.forEach(fo => {
      if (fo.specialTitel) kategorier.add(fo.specialTitel)
      else if (fo.kategori && fo.kategori !== 'NORMAL') kategorier.add(fo.kategori)
    })
  )
  return [...kategorier].sort()
})

const harAktiveFiltre = computed(() => valgtGenre.value || valgtKategori.value)

function nulstilFiltre() {
  valgtGenre.value = ''
  valgtKategori.value = ''
}

// ── Filtrering ──
const filtreretFilm = computed(() => {
  if (!data.value?.film) return []

  return data.value.film.filter(film => {
    const harForestillingDato = valgtDato.value
      ? film.forestillinger?.some(fo => fo.tidspunkt?.startsWith(valgtDato.value))
      : film.forestillinger?.length > 0
    if (!harForestillingDato) return false

    if (valgtGenre.value && !film.genrer?.includes(valgtGenre.value)) return false

    if (valgtKategori.value) {
      const harKategori = film.forestillinger?.some(fo =>
        (!valgtDato.value || fo.tidspunkt?.startsWith(valgtDato.value)) &&
        (fo.specialTitel === valgtKategori.value || fo.kategori === valgtKategori.value)
      )
      if (!harKategori) return false
    }

    return true
  })
})

function filtreretForestillinger(film) {
  return film.forestillinger?.filter(fo => {
    if (!fo.tidspunkt?.startsWith(valgtDato.value)) return false
    if (valgtKategori.value) {
      return fo.specialTitel === valgtKategori.value || fo.kategori === valgtKategori.value
    }
    return true
  }) ?? []
}

function filtreretForestillingerGrupperet(film) {
  const forestillinger = film.forestillinger?.filter(fo => {
    if (valgtKategori.value) {
      return fo.specialTitel === valgtKategori.value || fo.kategori === valgtKategori.value
    }
    return true
  }) ?? []

  const grupper = {}
  forestillinger.forEach(fo => {
    const dato = fo.tidspunkt?.split(' ')[0]
    if (!dato) return
    if (!grupper[dato]) grupper[dato] = []
    grupper[dato].push(fo)
  })
  return grupper
}

function formaterTid(tidspunkt) {
  if (!tidspunkt) return ''
  const dele = tidspunkt.split(' ')
  return dele[1]?.slice(0, 5) ?? tidspunkt
}

const dagNavneFulle = ['Søndag', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag']
const månederFulle = ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']

function formaterDato(iso) {
  const d = new Date(iso)
  return `${dagNavneFulle[d.getDay()]} ${d.getDate()}. ${månederFulle[d.getMonth()]}`
}
</script>

<style scoped>
/* ── Header ── */
.program__header {
  padding-bottom: 1rem;
}

.program__titel {
  font-size: 2.5rem;
  color: #E9C588;
  font-weight: 700;
}

.program__brodtekst {
  font-size: 15px;
  line-height: 1.8;
  color: #ffffff;
  max-width: 600px;
  margin-top: 1rem;
}

/* ── Filtre ── */
.filtre {
  padding-bottom: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

/* ── Dato-stribe ── */
.dato__stribe {
  display: flex;
  align-items: center;
  gap: 0.5rem;
}

.dato__nav {
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  background: transparent;
  border: 1px solid #E9C588;
  background: #E9C588;
  color: #000000;
  font-size: 2rem;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: border-color 0.2s, color 0.2s;
}

.dato__nav:hover {
  border-color: #E9C588;
  color: #E9C588;
}

.dato__liste {
  display: flex;
  gap: 0.5rem;
  overflow-x: auto;
  scrollbar-width: none;
  flex: 1;
}

.dato__liste::-webkit-scrollbar {
  display: none;
}

.dato__knap {
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 0.5rem 1rem;
  border: 1px solid #3a3748;
  background: transparent;
  color: #ffffff;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.05em;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s, background 0.2s;
  font-family: inherit;
  gap: 0.2rem;
  min-width: 80px;
}

.dato__knap.aktiv {
  border-color: #E9C588;
  background: #E9C588;
  color: #1a1825;
}

.dato__knap:not(.aktiv):hover {
  border-color: #E9C588;
  color: #E9C588;
}

.dato__dag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.1em;
}

.dato__nummer {
  font-size: 12px;
  font-weight: 400;
}

/* ── Dropdown filtre ── */
.filtre__dropdowns {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  flex-wrap: wrap;
}

.filtre__select {
  padding: 0.5rem 1rem;
  border: 1px solid #3a3748;
  background: #1a1825;
  color: #ffffff;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  appearance: none;
  padding-right: 2rem;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%23ffffff' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E");
  background-repeat: no-repeat;
  background-position: right 0.75rem center;
  transition: border-color 0.2s;
}

.filtre__select:focus {
  outline: none;
  border-color: #E9C588;
}

.filtre__nulstil {
  display: flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.5rem 1rem;
  border: 1px solid #3a3748;
  background: transparent;
  color: #ffffff;
  font-size: 13px;
  font-family: inherit;
  cursor: pointer;
  transition: border-color 0.2s, color 0.2s;
}

.filtre__nulstil:hover {
  border-color: #E9C588;
  color: #E9C588;
}

/* ── Film liste ── */
.resultater {
  padding-bottom: 4rem;
}

.film__liste {
  display: flex;
  flex-direction: column;
}

.film__raekke {
  display: flex;
  align-items: center;
  gap: 1.5rem;
  padding: 1.5rem 0;
  border-bottom: 1px solid #2a2838;
}

.film__plakat-link {
  flex-shrink: 0;
}

.film__plakat {
  width: 200px;
  aspect-ratio: 2 / 3;
  object-fit: cover;
  display: block;
}

.film__info {
  flex: 0 0 260px;
  min-width: 0;
}

.film__titel-link {
  text-decoration: none;
}

.film__titel {
  font-size: 1.4rem;
  color: #E9C588;
  font-weight: 600;
  margin-bottom: 0.3rem;
  transition: opacity 0.2s;
}

.film__titel-link:hover .film__titel {
  opacity: 0.75;
}

.film__meta {
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-bottom: 0.75rem;
  font-weight: b;
}

.film__meta-item {
  font-size: 1rem;
  color: #ffffff;
}

.film__trailer-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  padding: 0.6rem 1.25rem;
  background: #E9C588;
  border: 1px solid #E9C588;
  color: #1a1825;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
}

.film__trailer-btn:hover {
  background: transparent;
  color: #E9C588;
}

/* ── Forestillinger enkelt dato ── */
.film__forestillinger {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  flex: 1;
  align-items: flex-start;
}

.forestilling {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.25rem;
}

.forestilling__badges {
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
}

.forestilling__badge {
  font-size: 9px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #E9C588;
  text-align: center;
  white-space: nowrap;
}

.forestilling__badge--kategori {
  color: #ffffff;
}

/* ── Ticket (uændret) ── */
.ticket {
  display: flex;
  text-decoration: none;
  cursor: pointer;
  position: relative;
}

.ticket__body {
  position: relative;
  background: #E9C588;
  border-right: none;
  padding: 0.5rem 0.85rem;
  transition: all 0.3s ease;
  z-index: 2;
}

.ticket__sal {
  font-size: 9px;
  color: #FFFFFF;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  margin-bottom: 2px;
  white-space: nowrap;
}

.ticket__tid {
  font-size: 18px;
  font-weight: 700;
  color: #FFFFFF;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.ticket__punch-right {
  position: absolute;
  right: -7px;
  top: 50%;
  transform: translateY(-50%);
  width: 13px;
  height: 13px;
  background: #292733;
  border-radius: 50%;
  z-index: 3;
}

.ticket__stub {
  position: relative;
  background: #E9C588;
  padding: 0.5rem 0.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
  transform: translateX(-2px);
  z-index: 1;
  border-left: 0.3rem solid white;
}

.ticket__stub-text {
  font-size: 8px;
  color: #FFFFFF;
  writing-mode: vertical-rl;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  transition: color 0.3s ease;
  white-space: nowrap;
}

.ticket__punch-left {
  position: absolute;
  left: -7px;
  top: 50%;
  transform: translateY(-50%);
  width: 13px;
  height: 13px;
  background: #292733;
  border-radius: 50%;
  z-index: 3;
}

.ticket:hover .ticket__stub {
  transform: translateX(7px) rotate(3deg) translateY(2px);
  opacity: 0.7;
}

/* ── Forestillinger grupperet (alle dage) ── */
.film__forestillinger--grupperet {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  flex-wrap: nowrap;
}

.forestilling__gruppe {
  display: flex;
  align-items: center;
  gap: 1rem;
}

.forestilling__gruppe-dato {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #ffffff;
  white-space: nowrap;
  min-width: 110px;
}

.forestilling__gruppe-tider {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  align-items: center;
}

/* ── Loading / ingen resultater ── */
.loading,
.ingen-resultater {
  padding: 4rem 0;
  color: #ffffff;
  font-size: 14px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.ingen-resultater .ti {
  font-size: 2rem;
}

/* ── Responsive ── */
@media (max-width: 900px) {
  .film__raekke {
    flex-wrap: wrap;
  }

  .film__info {
    flex: 1;
  }

  .film__forestillinger {
    flex: 0 0 100%;
  }
}

@media (max-width: 600px) {
  .program__header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .filtre__dropdowns {
    flex-direction: column;
    align-items: flex-start;
  }

  .filtre__select {
    width: 100%;
  }

  .forestilling__gruppe {
    flex-direction: column;
    align-items: flex-start;
    gap: 0.4rem;
  }
}
</style>