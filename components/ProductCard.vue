<template>
  <div class="product-card">
    <div class="product-card__image">
      <img :src="product.image" :alt="product.name" />
    </div>
    <div class="product-card__content">
      <h4 class="product-card__title">{{ product.name }}</h4>
      <div class="product-card__description">
        {{ product.description || 'Многофункциональное вытяжное устройство для жилых помещений' }}
      </div>
      <div class="product-card__price">
        <div class="product-card__price-range">{{ product.priceRange }}</div>
        <div class="product-card__price-usd">{{ product.priceUSD }}</div>
      </div>
      <button 
        type="button"
        @click="cart.addItem(product)"
        class="product-card__btn"
      >
        Подробнее
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useCartStore } from '~/stores/cart'

const cart = useCartStore()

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
  margin-bottom: 5px;
  display: flex;
  justify-content: center;
  height: 245px;
  padding: 10px;
}

.product-card__image img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.product-card__content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.product-card__title {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 10px;
  color: var(--color-text-main);
}

.product-card__description {
  font-size: 14px;
  line-height: 1.45;
  color: var(--color-text-main);
  margin-bottom: 30px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.product-card__price {
  margin-bottom: 20px;
}

.product-card__price-range {
  font-size: 22px;
  font-weight: 700;
  margin-bottom: 3px;
  font-family: var(--font-family-alt);
  color: var(--color-text-main);
  letter-spacing: -0.02em;
}

.product-card__price-usd {
  font-size: 16px;
  color: var(--color-text-secondary);
  font-family: var(--font-family-alt);
}

.product-card__btn {
  width: 100%;
  padding: 14px;
  border-radius: 4px;
  background: var(--color-primary);
  color: white;
  font-size: 16px;
  font-weight: 600;
  text-align: center;
  margin-top: auto;
  transition: background 0.2s;
}

.product-card__btn:hover {
  background: var(--color-hover);
}
</style>
