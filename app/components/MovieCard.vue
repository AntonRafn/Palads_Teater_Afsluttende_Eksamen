<!-- <template>
  <div class="kort">
    <img
      v-if="plakat"
      :src="plakat"
      :alt="titel"
      class="kort__plakat"
    />
    <div class="kort__indhold">
      <div>
        <div class="kort__top">
          <h3 class="kort__titel">{{ titel }}</h3>
          <span v-if="censur" class="kort__censur">{{ censur }}</span>
        </div>
        <div class="kort__tider">
          <div
            v-for="forestilling in forestillinger"
            :key="forestilling.id"
            class="billet"
          >
            {{ forestilling.tidspunkt.split(' ')[1] }}
          </div>
        </div>
      </div>
      <div class="kort__bund">
        <span class="kort__meta">{{ spilletid }} min</span>
        <NuxtLink :to="`/film/${slug}`" class="kort__btn">Læs mere</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  id: Number,
  titel: String,
  plakat: String,
  censur: String,
  spilletid: Number,
  forestillinger: Array,
})

const slug = lagSlug(props.id, props.titel)
</script>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600&family=Jost:wght@300;400;500&display=swap');

.kort {
  display: flex;
  border-radius: 8px;
  overflow: hidden;
  background: #292733;
  border: 0.5px solid #3a3848;
  height: 130px;
  transition: border-color 0.25s;
}

.kort:hover { border-color: #F8E0A0; }

.kort__plakat {
  width: 88px;
  height: 130px;
  flex-shrink: 0;
  object-fit: cover;
  object-position: top;
  display: block;
}

.kort__indhold {
  display: flex;
  flex-direction: column;
  padding: 0.85rem 1rem;
  flex: 1;
  justify-content: space-between;
  min-width: 0;
}

.kort__top {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 6px;
}

.kort__titel {
  font-family: 'Playfair Display', serif;
  font-size: 13px;
  color: #ffffff;
  line-height: 1.3;
  flex: 1;
  min-width: 0;
}

.kort__censur {
  font-family: 'Jost', sans-serif;
  font-size: 9px;
  color: #F8E0A0;
  border: 0.5px solid #F8E0A0;
  padding: 2px 5px;
  border-radius: 2px;
  white-space: nowrap;
  flex-shrink: 0;
}

.kort__tider {
  display: flex;
  gap: 5px;
  flex-wrap: wrap;
  margin-top: 6px;
}

.billet {
  position: relative;
  height: 26px;
  padding: 0 10px;
  background: #F8E0A0;
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-family: 'Jost', sans-serif;
  font-size: 11px;
  font-weight: 500;
  color: #1a1825;
  letter-spacing: 0.04em;
  transition: background 0.2s;
  overflow: visible;
}

.billet::after {
  content: '';
  position: absolute;
  top: 50%;
  right: -6px;
  transform: translateY(-50%) scaleX(0);
  transform-origin: right center;
  width: 12px;
  height: 12px;
  border-radius: 50%;
  background: #292733;
  transition: transform 0.22s ease;
  z-index: 2;
}

.billet:hover::after { transform: translateY(-50%) scaleX(1); }
.billet:hover { background: #F8E0A0; }

.kort__bund {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.kort__meta {
  font-family: 'Jost', sans-serif;
  font-size: 10px;
  color: #ffffff;
}

.kort__btn {
  font-family: 'Jost', sans-serif;
  font-size: 10px;
  font-weight: 500;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #E9C588;
  border: 0.5px solid #E9C588;
  padding: 4px 10px;
  border-radius: 2px;
  background: transparent;
  cursor: pointer;
  text-decoration: none;
}
</style> -->