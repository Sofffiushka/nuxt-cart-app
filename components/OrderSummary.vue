<template>
  <div class="order-summary">
    <h2 class="order-summary__title">Итого</h2>
    
    <div class="order-summary__info">
      <div class="order-summary__row">
        <span class="order-summary__label">Сумма заказа</span>
        <span class="order-summary__value">{{ formatPrice(totalPrice) }} ₽</span>
      </div>
      <div class="order-summary__row">
        <span class="order-summary__label">Количество</span>
        <span class="order-summary__value">{{ totalItems }} шт</span>
      </div>
      <div class="order-summary__row">
        <span class="order-summary__label">Установка</span>
        <span class="order-summary__value">{{ installationEnabled ? 'Да' : 'Нет' }}</span>
      </div>
    </div>
    
    <div class="order-summary__total">
      <span class="order-summary__total-label">Стоимость товаров</span>
      <span class="order-summary__total-value">{{ formatPrice(grandTotal) }} ₽</span>
    </div>
    
    <div class="order-summary__actions">
      <button 
        @click="handleCheckout" 
        class="order-summary__btn order-summary__btn--primary" 
        :disabled="items.length === 0"
      >
        Оформить заказ
      </button>
      <button class="order-summary__btn order-summary__btn--outline">
        Купить в 1 клик
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'

const cartStore = useCartStore()
const { items, totalItems, totalPrice, installationEnabled, grandTotal } = storeToRefs(cartStore)

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price).replace(/\s/g, ' ')
}

const handleCheckout = () => {
  console.log('Checkout clicked')
  cartStore.checkout()
}
</script>

<style scoped>
.order-summary {
  /* Контейнер берет стили из боковой панели в макете (cart-layout__sidebar) */
}

.order-summary__title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 28px;
  color: var(--color-text-main);
}

.order-summary__info {
  margin-bottom: 25px;
}

.order-summary__row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
}

.order-summary__label {
  font-size: 16px;
  font-weight: 500;
  color: var(--color-text-main);
}

.order-summary__value {
  font-size: 16px;
  font-family: var(--font-family-alt);
  color: var(--color-text-main);
}

.order-summary__total {
  padding-top: 25px;
  border-top: 1px solid var(--color-border);
  margin-bottom: 30px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}

.order-summary__total-label {
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-main);
}

.order-summary__total-value {
  font-size: 26px;
  font-weight: 700;
  font-family: var(--font-family-alt);
  color: var(--color-text-main);
  letter-spacing: -0.02em;
}

.order-summary__actions {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.order-summary__btn {
  width: 100%;
  padding: 14px;
  border-radius: 4px;
  font-size: 18px;
  font-weight: 700;
  text-align: center;
  transition: all 0.2s;
}

.order-summary__btn--primary {
  background: var(--color-primary);
  color: white;
  border: 1px solid var(--color-primary);
}

.order-summary__btn--primary:hover:not(:disabled) {
  background: var(--color-hover);
  border-color: var(--color-hover);
}

.order-summary__btn--primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.order-summary__btn--outline {
  background: white;
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}

.order-summary__btn--outline:hover {
  background: var(--color-bg-light);
}
</style>
