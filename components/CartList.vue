<template>
  <div class="cart-list">
    <div v-if="cart.items.length > 0">
      <CartItem 
        v-for="item in cart.items" 
        :key="item.id" 
        :item="item" 
      />
      <InstallationBlock />
    </div>
    <div v-else class="cart-list__empty">
      Ваша корзина пуста
    </div>
  </div>
</template>

<script setup lang="ts">
const cart = useCartStore()
</script>

<style scoped>
.cart-list {
  margin-bottom: 50px;
}

.cart-list__empty {
  padding: 40px;
  text-align: center;
  font-size: 18px;
  color: var(--color-text-secondary);
  border: 1px dashed var(--color-border);
  border-radius: 4px;
}
</style>
