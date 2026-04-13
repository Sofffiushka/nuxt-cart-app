<template>
  <div class="installation">
    <label class="installation__label">
      <input 
        type="checkbox" 
        :checked="cart.installationEnabled" 
        @change="cart.toggleInstallation"
        class="installation__checkbox"
      >
      <div class="installation__custom-checkbox">
        <svg width="14" height="11" viewBox="0 0 14 11" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M1 5L5 9L13 1" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </div>
      
      <div class="installation__icon">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.5 2C13.5 1 12 1 11 2L2 11C1 12 1 13.5 2 14.5L5.5 18L18 5.5L14.5 2Z" stroke="#0069B4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <path d="M15 5L12 8" stroke="#0069B4" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="7" cy="13" r="1" fill="#0069B4"/>
        </svg>
      </div>
      
      <div class="installation__content">
        <div class="installation__title">Установка</div>
        <div class="installation__description">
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
.installation {
  background: var(--color-bg-light);
  border-radius: 4px;
  padding: 17px 28px;
  margin-top: 25px;
}

.installation__label {
  display: flex;
  align-items: center;
  cursor: pointer;
}

.installation__checkbox {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  border: 0;
}

.installation__custom-checkbox {
  width: 20px;
  height: 20px;
  border: 1px solid var(--color-border);
  border-radius: 2px;
  background: #fff;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 20px;
  transition: all 0.2s;
  box-shadow: inset 0 2px 4px rgba(0, 0, 0, 0.05);
}

.installation__custom-checkbox svg {
  opacity: 0;
  transform: scale(0.5);
  transition: all 0.2s;
}

.installation__checkbox:checked + .installation__custom-checkbox {
  background: var(--color-primary);
  border-color: var(--color-primary);
}

.installation__checkbox:checked + .installation__custom-checkbox svg {
  opacity: 1;
  transform: scale(1);
}

.installation__icon {
  width: 50px;
  height: 50px;
  background: #fff;
  border-radius: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  margin-right: 20px;
}

.installation__title {
  font-size: 16px;
  font-weight: 700;
  margin-bottom: 2px;
  color: var(--color-text-main);
}

.installation__description {
  font-size: 14px;
  color: var(--color-text-secondary);
  line-height: 1.5;
}
</style>
