<template>
  <header class="header">
    <NuxtLink to="/" class="header__logo-link">
      <img src="/logo/palads_hvid_logo.png" alt="Palads Teatret" class="header__logo" />
    </NuxtLink>

    <nav class="header__nav" :class="{ 'header__nav--aaben': menuAaben }">
      <NuxtLink to="/program" class="header__link" @click="menuAaben = false">Program</NuxtLink>
      <NuxtLink to="/kommende" class="header__link" @click="menuAaben = false">Kommende Film</NuxtLink>
      <NuxtLink to="/events" class="header__link" @click="menuAaben = false">Events</NuxtLink>
      <NuxtLink to="/kiosken" class="header__link" @click="menuAaben = false">Kiosken</NuxtLink>
      <NuxtLink to="/kontakt" class="header__link" @click="menuAaben = false">Kontakt</NuxtLink>
    </nav>

    <button class="header__burger" @click="menuAaben = !menuAaben" aria-label="Menu">
      <i :class="menuAaben ? 'ti ti-x' : 'ti ti-menu-2'"></i>
    </button>

  </header>
</template>

<script setup>
const menuAaben = ref(false)
</script>

<style scoped>
.header {
  display: flex;
  align-items: center;
  gap: 3rem;
  padding: 0 4rem;
  height: 80px;
  background: #292733;
  position: sticky;
  top: 0;
  z-index: 100;
}

.header__logo-link {
  flex-shrink: 0;
}

.header__logo {
  height: 52px;
  display: block;
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 2.5rem;
}

.header__link {
  font-family: 'Jost', sans-serif;
  font-size: 15px;
  font-weight: 400;
  color: #ffffff;
  text-decoration: none;
  letter-spacing: 0.02em;
  transition: color 0.2s;
  position: relative;
}

.header__link::after {
  content: '';
  position: absolute;
  bottom: -4px;
  left: 0;
  width: 0;
  height: 0.5px;
  background: #E9C588;
  transition: width 0.25s ease;
}

.header__link:hover { color: #E9C588; }
.header__link:hover::after { width: 100%; }
.header__link.router-link-active { color: #E9C588; }

.header__burger {
  display: none;
  background: none;
  border: none;
  color: #ffffff;
  font-size: 1.5rem;
  cursor: pointer;
  margin-left: auto;
  padding: 0;
}

/* MOBIL */
@media (max-width: 768px) {
  .header {
    padding: 0 1.5rem;
    flex-wrap: wrap;
    height: auto;
    min-height: 70px;
  }

  .header__burger {
    display: flex;
    align-items: center;
  }

  .header__nav {
    display: none;
    flex-direction: column;
    align-items: flex-start;
    gap: 0;
    width: 100%;
    margin-left: 0;
    padding-bottom: 1rem;
  }

  .header__nav--aaben {
    display: flex;
  }

  .header__link {
    width: 100%;
    padding: 0.75rem 0;
    border-bottom: 0.5px solid #3a3848;
    font-size: 16px;
  }

  .header__link:last-child {
    border-bottom: none;
  }

  .header__link::after {
    display: none;
  }
}
</style>