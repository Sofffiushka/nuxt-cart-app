<template>
  <div class="order-summary">
    <h2 class="order-summary__title">Итого</h2>
    
    <div class="order-summary__rows">
      <div class="order-summary__row">
        <span>Сумма заказа</span>
        <span>{{ formatPrice(cart.totalPrice) }} &#8381;</span>
      </div>
      <div class="order-summary__row">
        <span>Количество</span>
        <span>{{ cart.totalItems }} шт</span>
      </div>
      <div class="order-summary__row">
        <span>Установка</span>
        <span>{{ cart.installationEnabled ? 'Да' : 'Нет' }}</span>
      </div>
    </div>
    
    <div class="order-summary__total">
      <div class="order-summary__price-label">Стоимость товаров</div>
      <div class="order-summary__price-value">{{ formatPrice(cart.grandTotal) }} &#8381;</div>
    </div>
    
    <div class="order-summary__actions">
      <button @click="handleCheckout" class="btn btn--primary" :disabled="cart.items.length === 0">
        Оформить заказ
      </button>
      <button class="btn btn--outline">
        Купить в 1 клик
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
const cart = useCartStore()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price)
}

const handleCheckout = async () => {
  try {
    const response = await $fetch('/api/order', {
      method: 'POST',
      body: {
        items: cart.items,
        totalItems: cart.totalItems,
        totalPrice: cart.totalPrice,
        installation: cart.installationEnabled
      }
    })
    alert('Заказ успешно оформлен!')
    console.log('Order response:', response)
  } catch (error) {
    console.error('Checkout error:', error)
    alert('Ошибка при оформлении заказа')
  }
}
</script>

<style scoped>
.order-summary__title {
  font-size: 24px;
  font-weight: 700;
  margin-bottom: 30px;
}

.order-summary__rows {
  margin-bottom: 30px;
}

.order-summary__row {
  display: flex;
  justify-content: space-between;
  margin-bottom: 15px;
  font-size: 16px;
}

.order-summary__total {
  padding-top: 25px;
  border-top: 1px solid var(--color-border);
  margin-bottom: 35px;
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
}

.order-summary__price-label {
  font-size: 16px;
  font-weight: 700;
}

.order-summary__price-value {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: 0.02em;
}

.order-summary__actions {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.btn {
  padding: 15px;
  border-radius: 4px;
  font-size: 16px;
  font-weight: 700;
  text-align: center;
  transition: all 0.2s;
}

.btn--primary {
  background: var(--color-primary);
  color: white;
}

.btn--primary:hover:not(:disabled) {
  background: var(--color-hover);
}

.btn--primary:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.btn--outline {
  border: 1px solid var(--color-primary);
  color: var(--color-primary);
}

.btn--outline:hover {
  background: var(--color-bg-light);
}
</style>
