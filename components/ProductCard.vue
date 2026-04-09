<template>
  <div class="product-card">
    <div class="product-card__image">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-card__content">
      <h4 class="product-card__title">{{ product.name }}</h4>
      <div class="product-card__description">
        {{ product.description || 'Вытяжка для кухни с мощным мотором и низким уровнем шума' }}
      </div>
      <div class="product-card__price-range">{{ product.priceRange }}</div>
      <div class="product-card__price-usd text-secondary">{{ product.priceUSD }}</div>
      <button class="product-card__btn btn btn--primary">Подробнее</button>
    </div>
  </div>
</template>

<script setup lang="ts">
const props = defineProps<{
  product: {
    id: number
    name: string
    priceRange: string
    priceUSD: string
    image: string
    description?: string
  }
}>()
</script>

<style scoped>
.product-card {
  background: var(--color-bg-light);
  padding: 25px;
  border-radius: 4px;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.product-card__image {
  margin-bottom: 25px;
  display: flex;
  justify-content: center;
  height: 200px;
}

.product-card__image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-card__title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
}

.product-card__description {
  font-size: 14px;
  color: var(--color-text-main);
  margin-bottom: 40px;
  line-height: 1.4;
}

.product-card__price-range {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 5px;
}

.product-card__price-usd {
  font-size: 14px;
  margin-bottom: 30px;
}

.product-card__btn {
  width: 100%;
  margin-top: auto;
}
</style>
