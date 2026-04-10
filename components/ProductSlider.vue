<template>
  <div class="product-slider">
    <div class="product-slider__header">
      <h2 class="product-slider__title">Просмотренные товары</h2>
      <div class="product-slider__nav">
        <button class="product-slider__btn product-slider__btn--prev" aria-label="Предыдущий слайд">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 1L1 8L9 15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="product-slider__pagination"></div>
        <button class="product-slider__btn product-slider__btn--next" aria-label="Следующий слайд">
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L9 8L1 15" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
    
    <Swiper
      :modules="[Navigation, Pagination]"
      :slides-per-view="4"
      :space-between="20"
      :navigation="{
        prevEl: '.product-slider__btn--prev',
        nextEl: '.product-slider__btn--next',
      }"
      :pagination="swiperPagination"
      :breakpoints="{
        320: { slidesPerView: 1 },
        640: { slidesPerView: 2 },
        1024: { slidesPerView: 3 },
        1280: { slidesPerView: 4 }
      }"
      class="product-slider__swiper"
    >
      <SwiperSlide v-for="product in cart.recentlyViewed" :key="product.id">
        <ProductCard :product="product" />
      </SwiperSlide>
    </Swiper>
  </div>
</template>

<script setup lang="ts">
import { Swiper, SwiperSlide } from 'swiper/vue'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const cart = useCartStore()

const swiperPagination = {
  el: '.product-slider__pagination',
  type: 'fraction' as const,
  renderFraction: (currentClass: string, totalClass: string) => {
    return `<span class="${currentClass}"></span>` +
           ` <span class="product-slider__pagination-separator">/</span> ` +
           `<span class="${totalClass}"></span>`
  }
}
</script>

<style scoped>
.product-slider {
  margin-top: 95px;
  padding-bottom: 100px;
}

.product-slider__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 45px;
}

.product-slider__title {
  font-size: 30px;
  font-weight: 700;
  color: var(--color-text-main);
}

.product-slider__nav {
  display: flex;
  align-items: center;
  gap: 20px;
}

.product-slider__btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: #90A2B1;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.product-slider__btn:hover {
  background: var(--color-text-main);
}

.product-slider__pagination {
  font-size: 18px;
  color: var(--color-text-secondary);
  font-family: var(--font-family-alt);
  display: flex;
  align-items: center;
  width: auto !important;
  position: static !important;
}

:deep(.swiper-pagination-current) {
  font-size: 24px;
  font-weight: 500;
  color: var(--color-text-main);
}

.product-slider__pagination-separator {
  margin: 0 4px;
}

.product-slider__swiper {
  width: 100%;
}
</style>
