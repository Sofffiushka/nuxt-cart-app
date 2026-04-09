<template>
  <div class="page-cart">
    <AppHeader />
    
    <main class="container">
      <div class="breadcrumbs">
        <span class="breadcrumbs__item">Главная</span>
        <span class="breadcrumbs__separator">
          <svg width="5" height="8" viewBox="0 0 5 8" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 7L4 4L1 1" stroke="#33374E" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <span class="breadcrumbs__item breadcrumbs__item--current">Корзина</span>
      </div>

      <div class="page-cart__header">
        <div class="page-cart__title-wrap">
          <h1 class="page-cart__title">Ваша корзина</h1>
          <span class="page-cart__count">{{ cart.totalItems }} {{ pluralize(cart.totalItems, ['товар', 'товара', 'товаров']) }}</span>
        </div>
        <div class="page-cart__clear-wrap">
          <button @click="cart.clearCart" class="page-cart__clear">Очистить корзину</button>
        </div>
      </div>
      
      <div class="cart-layout">
        <div class="cart-layout__main">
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
import { pluralize } from '~/utils/pluralize'
const cart = useCartStore()
</script>

<style scoped>
.page-cart__clear-wrap {
  display: flex;
  justify-content: center;
  margin: 30px 0;
}

.page-cart__clear {
  font-size: 14px;
  color: var(--color-text-secondary);
  text-decoration: underline;
  text-underline-offset: 4px;
  transition: color 0.2s;
}

.page-cart__clear:hover {
  color: var(--color-text-main);
}
</style>
