<template>
  <div class="page-cart">
    <AppHeader />
    
    <main class="container">
      <nav class="breadcrumbs page-cart__breadcrumbs">
        <ul class="breadcrumbs__list">
          <li class="breadcrumbs__item">
            <a href="/" class="breadcrumbs__link">Главная</a>
          </li>
          <li class="breadcrumbs__separator">
            <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0.84 7.08L3.76 4L0.84 0.92" stroke="#33374E" stroke-width="0.8" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </li>
          <li class="breadcrumbs__item breadcrumbs__item--current">Корзина</li>
        </ul>
      </nav>

      <div class="cart-layout">
        <div class="cart-layout__main">
          <div class="page-cart__header">
            <div class="page-cart__title-group">
              <h1 class="page-cart__title">Ваша корзина</h1>
              <span class="page-cart__quantity">{{ totalItems }} {{ pluralize(totalItems, ['товар', 'товара', 'товаров']) }}</span>
            </div>
            <button @click="cartStore.clearCart" class="page-cart__clear-btn">Очистить корзину</button>
          </div>
          <CartList />
        </div>
        
        <aside class="cart-layout__sidebar">
          <OrderSummary />
        </aside>
      </div>
      
      <ProductSlider />
    </main>
  </div>
</template>

<script setup lang="ts">
import { storeToRefs } from 'pinia'
import { useCartStore } from '~/stores/cart'
import { pluralize } from '~/utils/pluralize'

const cartStore = useCartStore()
const { totalItems } = storeToRefs(cartStore)
</script>

<style scoped>
.page-cart {
  min-height: 100vh;
  background: #fff;
}

.page-cart__breadcrumbs {
  margin-top: 25px;
  margin-bottom: 60px;
}

.breadcrumbs__list {
  display: flex;
  align-items: center;
  gap: 10px;
  list-style: none;
  padding: 0;
  margin: 0;
}

.breadcrumbs__link {
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-main);
  text-decoration: none;
}

.breadcrumbs__item--current {
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-text-secondary);
}

.breadcrumbs__separator {
  display: flex;
  align-items: center;
}

.page-cart__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  margin-bottom: 25px;
}

.page-cart__title-group {
  display: flex;
  align-items: baseline;
  gap: 22px;
}

.page-cart__title {
  font-size: 44px;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  color: var(--color-text-main);
}

.page-cart__quantity {
  font-size: 18px;
  color: var(--color-text-secondary);
  font-family: var(--font-family-alt);
}

.page-cart__clear-btn {
  font-size: 14px;
  color: var(--color-text-secondary);
  text-decoration: underline;
  text-underline-offset: 4px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 0;
  margin-bottom: 8px;
  transition: color 0.2s;
}

.page-cart__clear-btn:hover {
  color: var(--color-text-main);
}

.cart-layout {
  display: grid;
  grid-template-columns: 1fr 425px;
  gap: 55px;
  align-items: center;
}

.cart-layout__sidebar {
  background: var(--color-bg-light);
  border-radius: 4px;
  padding: 35px 30px;
}
</style>
