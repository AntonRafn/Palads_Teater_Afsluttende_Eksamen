<template>
  <div>
    <NuxtRouteAnnouncer />
    <NuxtLayout>
      <NuxtPage />
    </NuxtLayout>
  </div>
</template>

<style>
@import url('https://fonts.googleapis.com/css2?family=Anton&family=Roboto:ital,wght@0,100..900;1,100..900&display=swap');
@import '@tabler/icons-webfont/dist/tabler-icons.css';
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700&family=Jost:wght@300;400;500&display=swap');

*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  background-image: url('/logo/BG_DESKTOP_C_01.jpg');
  background-size: cover;
  background-attachment: fixed;
  color: #ffffff;
  font-family: "Roboto", sans-serif;
}
body::after {
  content: '';
  position: fixed;
  right: 0;
  bottom: 0;
  top: auto;
  height: 50vh;
  width: 30%;
  background-image: url('/logo/SISTERS_HVID_PNG_transparent.png');
  background-size: contain;
  background-repeat: no-repeat;
  background-position: right bottom;
  pointer-events: none;
  opacity: 0.1;
  z-index: -1;
}

h1, h2, h3, h4 {
  font-family: "Anton", sans-serif;
}

a {
  color: inherit;
  text-decoration: none;
}

.wrapper {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 4rem;
}
@media (max-width: 768px) {
  .wrapper {
    padding: 0 1.5rem;
  }
}

@media (max-width: 480px) {
  .wrapper {
    padding: 0 1rem;
  }
}
</style>