<template>
  <div class="installation-block" :class="{ 'installation-block--active': cart.installationEnabled }">
    <label class="installation-block__label">
      <input 
        type="checkbox" 
        :checked="cart.installationEnabled" 
        @change="cart.toggleInstallation"
        class="installation-block__checkbox"
      >
      <div class="installation-block__custom-checkbox">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.6667 5L7.50001 14.1667L3.33334 10" stroke="#0069B4" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      <div class="installation-block__tools">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M16.4834 3.01665C17.1667 3.51665 17.5 4.18332 17.5 5.01665C17.5 5.76665 17.2167 6.38332 16.65 6.86665L11.6334 11.4167C11.3667 11.6667 11.0834 11.7833 10.7834 11.7833C10.45 11.7833 10.1334 11.6333 9.83335 11.3333L8.66668 10.1667C8.36668 9.86665 8.21668 9.54998 8.21668 9.21665C8.21668 8.91665 8.35 8.61665 8.61668 8.31665L13.1667 3.34998C13.65 2.76665 14.2834 2.48332 15.0667 2.48332C15.9 2.48332 16.5667 2.81665 16.4834 3.01665ZM4.31668 12.0167L7.98335 15.6833L16.4167 5.86665L14.2334 3.68332L4.31668 12.0167ZM2.55 17.55C2.8 17.8 3.08335 17.9167 3.4 17.9167C3.71668 17.9167 4 17.8 4.25 17.55L14.4167 7.38332L12.75 5.71665L2.55 15.8833C2.3 16.1333 2.18335 16.4167 2.18335 16.7333C2.18335 17.05 2.3 17.3333 2.55 17.55Z" fill="#0069B4"/>
        </svg>
      </div>
      <div class="installation-block__content">
        <div class="installation-block__title">Установка</div>
        <div class="installation-block__description">
          Отметьте, если Вам необходима консультация профессионала по монтажу выбранных товаров.
        </div>
      </div>
    </label>
  </div>
</template>

<script setup lang="ts">
const cart = useCartStore()
</script>

<style scoped>
.installation-block {
  background: var(--color-bg-light);
  border-radius: 4px;
  padding: 25px;
  margin-top: 20px;
}

.installation-block__label {
  display: flex;
  align-items: center;
  cursor: pointer;
  gap: 20px;
}

.installation-block__checkbox {
  display: none;
}

.installation-block__custom-checkbox {
  width: 20px;
  height: 20px;
  border: 1px solid var(--color-border);
  border-radius: 2px;
  background: white;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.installation-block__custom-checkbox svg {
  opacity: 0;
  transition: opacity 0.2s;
}

.installation-block__checkbox:checked + .installation-block__custom-checkbox svg {
  opacity: 1;
}

.installation-block__tools {
  width: 80px;
  height: 80px;
  background: white;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.installation-block__title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 5px;
}

.installation-block__description {
  font-size: 14px;
  color: var(--color-text-secondary);
}
</style>
