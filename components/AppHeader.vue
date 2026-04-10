<template>
  <header class="header">
    <div class="container header__container">
      <div class="header-cart header__cart">
        <div class="header-cart__icon">
          <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10.6667 25.3333C11.4031 25.3333 12 24.7364 12 24C12 23.2636 11.4031 22.6667 10.6667 22.6667C9.93029 22.6667 9.33334 23.2636 9.33334 24C9.33334 24.7364 9.93029 25.3333 10.6667 25.3333Z" fill="#0069B4"/>
            <path d="M22.6667 25.3333C23.4031 25.3333 24 24.7364 24 24C24 23.2636 23.4031 22.6667 22.6667 22.6667C21.9303 22.6667 21.3333 23.2636 21.3333 24C21.3333 24.7364 21.9303 25.3333 22.6667 25.3333Z" fill="#0069B4"/>
            <path d="M6.66666 4H4V6.66667H6.66666L8.13333 17.6533C8.2612 18.6111 8.71861 19.4925 9.42149 20.136C10.1244 20.7796 11.0263 21.1422 11.96 21.1533V21.1533H23.3333V18.4867H11.9733C11.7583 18.4842 11.5513 18.4011 11.3912 18.2536C11.2312 18.1062 11.1274 17.9048 11.0991 17.6885L11.08 17.4867L10.74 14.9333H22.4267C22.6775 14.9334 22.9242 14.8647 23.1388 14.7351C23.3533 14.6055 23.528 14.4199 23.6427 14.2C23.7573 13.98 23.8077 13.7335 23.7881 13.4883L23.7867 13.48L22.9067 8.14667C22.8645 7.89606 22.7441 7.66556 22.5645 7.49129C22.3848 7.31702 22.1565 7.21041 21.9133 7.18733L21.84 7.18H8.38666L8.02666 4.30667L8.01333 4H6.66666Z" fill="#0069B4"/>
          </svg>
        </div>
        <div class="header-cart__content">
          <div class="header-cart__title">Ваша корзина</div>
          <div class="header-cart__info">
            <span class="header-cart__count">{{ totalItems }} {{ pluralize(totalItems, ['товар', 'товара', 'товаров']) }}</span>
            <span class="header-cart__total">{{ formatPrice(totalPrice) }} ₽</span>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { pluralize } from '~/utils/pluralize'

const cartStore = useCartStore()
const { totalItems, totalPrice } = storeToRefs(cartStore)

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('ru-RU').format(price).replace(/\s/g, ' ')
}
</script>

<style scoped>
.header {
  padding: 20px 0;
  background: #fff;
}

.header__container {
  display: flex;
  align-items: center;
}

.header-cart {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}

.header-cart__title {
  font-size: 14px;
  color: var(--color-text-main);
}

.header-cart__info {
  display: flex;
  flex-direction: column;
}

.header-cart__count {
  font-size: 12px;
  color: var(--color-text-secondary);
}

.header-cart__total {
  font-size: 12px;
  font-weight: 700;
  color: var(--color-text-main);
}
</style>
