<template>
  <div class="cart-item">
    <div class="cart-item__image">
      <img :src="item.image" :alt="item.name" />
    </div>
    
    <div class="cart-item__info">
      <h3 class="cart-item__name">{{ item.name }}</h3>
      <p class="cart-item__description">{{ item.description }}</p>
      <p class="cart-item__sku">Артикул: {{ item.sku }}</p>
    </div>
    
    <div class="cart-item__actions">
      <div class="cart-item__counter">
        <button 
          type="button"
          @click="handleUpdateQuantity(item.id, -1)" 
          class="cart-item__counter-btn cart-item__counter-btn--minus"
        >
          <svg width="10" height="2" viewBox="0 0 10 2" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 1H10" stroke="#1F2432" stroke-width="1.2"/>
          </svg>
        </button>
        <div class="cart-item__counter-value">{{ item.quantity }}</div>
        <button 
          type="button"
          @click="handleUpdateQuantity(item.id, 1)" 
          class="cart-item__counter-btn cart-item__counter-btn--plus"
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M5 0V10M0 5H10" stroke="#1F2432" stroke-width="1.2"/>
          </svg>
        </button>
      </div>
      
      <div class="cart-item__price-info" v-if="item.quantity > 1">
        <span class="cart-item__unit-price">{{ formatPrice(item.price) }} ₽/шт.</span>
      </div>
    </div>
    
    <div class="cart-item__total">
      <span class="cart-item__price">{{ formatPrice(item.price * item.quantity) }} ₽</span>
    </div>
    
    <button 
      type="button"
      @click="handleRemoveItem(item.id)" 
      class="cart-item__remove" 
      aria-label="Удалить"
    >
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M1 1L13 13M1 13L13 1" stroke="#1F2432" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore, type CartItem } from '~/stores/cart'

const props = defineProps<{ item: CartItem }>()
const cartStore = useCartStore()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price).replace(/\s/g, ' ')
}

const handleUpdateQuantity = (id: number, delta: number) => {
  console.log(`Updating quantity for item ${id} by ${delta}`)
  cartStore.updateQuantity(id, delta)
}

const handleRemoveItem = (id: number) => {
  console.log(`Removing item ${id}`)
  cartStore.removeItem(id)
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

.cart-item:last-child {
  border-bottom: none;
}

.cart-item__image {
  width: 100px;
  height: 100px;
  margin-right: 30px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.cart-item__image img {
  max-width: 100%;
  max-height: 100%;
}

.cart-item__info {
  flex: 1;
  max-width: 260px;
  margin-right: 20px;
}

.cart-item__name {
  font-size: 16px;
  line-height: 1.45;
  font-weight: 600;
  margin-bottom: 6px;
  color: var(--color-text-main);
}

.cart-item__description {
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-text-main);
  margin-bottom: 7px;
}

.cart-item__sku {
  font-size: 14px;
  color: var(--color-text-secondary);
}

.cart-item__actions {
  flex: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
}

.cart-item__counter {
  display: flex;
  align-items: center;
  gap: 2px;
}

.cart-item__counter-btn {
  width: 34px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: var(--color-bg-light);
  border-radius: 4px;
  transition: opacity 0.2s;
}

.cart-item__counter-btn:hover {
  opacity: 0.7;
}

.cart-item__counter-value {
  width: 44px;
  height: 34px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 14px;
  font-family: var(--font-family-alt);
  background: var(--color-bg-light);
  border-radius: 4px;
}

.cart-item__price-info {
  position: absolute;
  top: 100%;
  margin-top: 8px;
  white-space: nowrap;
}

.cart-item__unit-price {
  font-size: 12px;
  color: var(--color-text-secondary);
  font-family: var(--font-family-alt);
}

.cart-item__total {
  width: 150px;
  text-align: right;
  margin-right: 40px;
}

.cart-item__price {
  font-size: 18px;
  font-weight: 700;
  font-family: var(--font-family-alt);
  color: var(--color-text-main);
}

.cart-item__remove {
  position: absolute;
  top: 20px;
  right: 0;
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: opacity 0.2s;
}

.cart-item__remove:hover {
  opacity: 0.6;
}
</style>
