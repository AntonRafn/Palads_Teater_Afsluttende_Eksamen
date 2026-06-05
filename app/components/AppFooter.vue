<template>
    <div class="wrapper">
  <footer class="footer">

    <div class="footer__hoved">

      <!-- NYHEDSBREV -->
      <div class="footer__nyhedsbrev">
        <div class="footer__nyhedsbrev-top">
          <i class="ti ti-mail footer__mail-ikon" aria-hidden="true"></i>
          <div>
            <h3 class="footer__nyhedsbrev-titel">Hold dig opdateret</h3>
            <p class="footer__nyhedsbrev-tekst">Få nyheder om film og events direkte i din indbakke</p>
          </div>
        </div>
        <div class="footer__input-wrapper">
          <input
            v-model="email"
            type="email"
            placeholder="Din E-mail..."
            class="footer__input"
          />
          <button class="footer__input-btn" @click="tilmeld">
            <i class="ti ti-arrow-right" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <!-- LINKS -->
      <div class="footer__links">

        <div class="footer__kolonne">
          <h4 class="footer__kolonne-titel">Besøg os</h4>
          <p class="footer__kolonne-tekst">Ørnevej 6A</p>
          <p class="footer__kolonne-tekst">9900</p>
          <p class="footer__kolonne-tekst">Frederikshavn</p>
        </div>

        <div class="footer__kolonne">
          <h4 class="footer__kolonne-titel">Juridisk</h4>
          <NuxtLink to="/betingelser" class="footer__kolonne-link">Betingelser</NuxtLink>
          <NuxtLink to="/persondata" class="footer__kolonne-link">Persondata</NuxtLink>
          <NuxtLink to="/cookies" class="footer__kolonne-link">Cookies</NuxtLink>
        </div>

      </div>

      <!-- SOCIALE MEDIER -->
      <div class="footer__sociale">
        <h4 class="footer__kolonne-titel">Følg os</h4>
        <div class="footer__sociale-ikoner">
          <a href="#" class="footer__sociale-link" aria-label="Facebook">
            <i class="ti ti-brand-facebook" aria-hidden="true"></i>
          </a>
          <a href="#" class="footer__sociale-link" aria-label="Instagram">
            <i class="ti ti-brand-instagram" aria-hidden="true"></i>
          </a>
        </div>
      </div>

    </div>

    <!-- BUND -->
    <div class="footer__bund">
      <p class="footer__bund-tekst">
        Palads Teatret anvender
        <a href="https://www.1stepahead.dk" class="footer__bund-link" target="_blank">billetsystemet Integra</a>
        fra
        <a href="https://www.1stepahead.dk" class="footer__bund-link" target="_blank">1StepAhead</a>
      </p>
    </div>

  </footer>
  </div>
</template>

<script setup>
const email = ref('')

const tilmeld = () => {
  console.log('Tilmeldt med:', email.value)
  email.value = ''
}
</script>

<style scoped>
.footer {
  background: #292733;
  margin-top: 4rem;
}

.footer__hoved {
  display: flex;
  align-items: flex-start;
  gap: 4rem;
  padding: 3rem 4rem;
  background-color: #1a1825;
  border-bottom: 0.5px solid #3a3848;
}

.footer__nyhedsbrev {
  flex: 1.5;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
}

.footer__nyhedsbrev-top {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

.footer__mail-ikon {
  font-size: 2rem;
  color: #E9C588;
  flex-shrink: 0;
  margin-top: 2px;
}

.footer__nyhedsbrev-titel {
  font-family: 'Playfair Display', serif;
  font-size: 16px;
  color: #E9C588;
  margin-bottom: 4px;
}

.footer__nyhedsbrev-tekst {
  font-size: 13px;
  color: #ffffff;
  line-height: 1.6;
}

.footer__input-wrapper {
  display: flex;
  border: 0.5px solid #3a3848;
  border-radius: 3px;
  overflow: hidden;
}

.footer__input {
  flex: 1;
  background: #1a1825;
  border: none;
  padding: 0.75rem 1rem;
  color: #ffffff;
  font-family: 'Jost', sans-serif;
  font-size: 13px;
  outline: none;
}

.footer__input::placeholder { color: #3a3848; }

.footer__input-btn {
  background: #E9C588;
  border: none;
  padding: 0 1rem;
  color: #1a1825;
  cursor: pointer;
  font-size: 16px;
  display: flex;
  align-items: center;
  transition: background 0.2s;
}

.footer__input-btn:hover { background: #dbb85a; }

.footer__links {
  display: flex;
  gap: 2rem;
  flex: 2;
}

.footer__kolonne {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding-right: 2rem;
  border-right: 0.5px solid #3a3848;
}

.footer__kolonne:last-child {
  border-right: none;
}

.footer__kolonne-titel {
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 500;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #E9C588;
  margin-bottom: 4px;
}

.footer__kolonne-tekst {
  font-size: 13px;
  color: #ffffff;
}

.footer__kolonne-link {
  font-size: 13px;
  color: #ffffff;
  text-decoration: none;
  transition: color 0.2s;
}

.footer__kolonne-link:hover { color: #E9C588; }

.footer__sociale {
  display: flex;
  flex-direction: column;
  gap: 1rem;
}

.footer__sociale-ikoner {
  display: flex;
  gap: 1rem;
}

.footer__sociale-link {
  font-size: 2rem;
  color: #ffffff;
  transition: color 0.2s;
}

.footer__sociale-link:hover { color: #E9C588; }

.footer__bund {
  padding: 1.25rem 4rem;
  text-align: center;
}

.footer__bund-tekst {
  font-size: 13px;
  color: #ffffff;
}

.footer__bund-link {
  color: #E9C588;
  text-decoration: underline;
}

/* TABLET */
@media (max-width: 768px) {
  .footer__hoved {
    flex-wrap: wrap;
    gap: 2rem;
    padding: 2rem;
  }

  .footer__nyhedsbrev {
    flex: 1 1 100%;
  }

  .footer__links {
    flex: 1 1 auto;
  }

  .footer__sociale {
    flex: 0 0 auto;
  }
}

/* MOBIL */
@media (max-width: 560px) {
  .footer__hoved {
    flex-direction: column;
    padding: 1.5rem;
  }

  .footer__links {
    flex-direction: column;
    width: 100%;
  }

  .footer__kolonne {
    border-right: none;
    border-bottom: 0.5px solid #3a3848;
    padding-right: 0;
    padding-bottom: 1rem;
  }

  .footer__kolonne:last-child {
    border-bottom: none;
  }

  .footer__bund {
    padding: 1rem 1.5rem;
  }

  .footer__hoved {
  align-items: center;
  text-align: center;
}

.footer__nyhedsbrev-top {
  flex-direction: column;
  align-items: center;
}

.footer__kolonne {
  align-items: center;
}

.footer__sociale-ikoner {
  justify-content: center;
}



.footer__input-btn {
  width: 100%;
  padding: 0.75rem;
  justify-content: center;
}

}
</style>