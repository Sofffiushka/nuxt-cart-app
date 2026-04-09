<template>
  <div class="cart-item">
    <div class="cart-item__image">
      <img :src="item.image" :alt="item.name" />
    </div>
    
    <div class="cart-item__content">
      <div class="cart-item__info">
        <h3 class="cart-item__name">{{ item.name }}</h3>
        <p class="cart-item__description">{{ item.description }}</p>
        <p class="cart-item__sku">Артикул: {{ item.sku }}</p>
      </div>
      
      <div class="cart-item__controls">
        <div class="quantity-picker">
          <button @click="cart.updateQuantity(item.id, -1)" class="quantity-picker__btn">
            <svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 1H10" stroke="#1F2432" stroke-width="2"/>
            </svg>
          </button>
          <span class="quantity-picker__value">{{ item.quantity }}</span>
          <button @click="cart.updateQuantity(item.id, 1)" class="quantity-picker__btn">
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 0V10M0 5H10" stroke="#1F2432" stroke-width="2"/>
            </svg>
          </button>
        </div>
        <div class="cart-item__price-wrap" v-if="item.quantity > 1">
          <span class="cart-item__unit-price">{{ formatPrice(item.price) }} &#8381;/шт.</span>
        </div>
      </div>
      
      <div class="cart-item__total-price">
        {{ formatPrice(item.price * item.quantity) }} &#8381;
      </div>
    </div>
    
    <button @click="cart.removeItem(item.id)" class="cart-item__remove">
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L13 13M1 13L13 1" stroke="#1F2432" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import type { CartItem } from '~/stores/cart'
const props = defineProps<{ item: CartItem }>()
const cart = useCartStore()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price)
}
</script>

<style scoped>
.cart-item {
  display: flex;
  align-items: center;
  padding: 25px 0;
  border-bottom: 1px solid var(--color-border);
  position: relative;
}

.cart-item__image {
  width: 100px;
  height: 100px;
  margin-right: 30px;
}

.cart-item__image img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.cart-item__content {
  flex: 1;
  display: flex;
  align-items: center;
}

.cart-item__info {
  flex: 2;
}

.cart-item__name {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 8px;
}

.cart-item__description {
  font-size: 14px;
  color: #1F2432;
  max-width: 250px;
  margin-bottom: 8px;
}

.cart-item__sku {
  font-size: 14px;
  color: #797B86;
}

.cart-item__controls {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

.quantity-picker {
  display: flex;
  align-items: center;
  background: var(--color-bg-light);
  border-radius: 4px;
  padding: 5px;
}

.quantity-picker__btn {
  width: 30px;
  height: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.quantity-picker__value {
  width: 40px;
  text-align: center;
  font-size: 14px;
}

.cart-item__unit-price {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.cart-item__total-price {
  flex: 1;
  text-align: right;
  font-size: 18px;
  font-weight: 700;
}

.cart-item__remove {
  position: absolute;
  top: 25px;
  right: 0;
  padding: 5px;
}
</style>
