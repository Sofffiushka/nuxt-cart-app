<template>
  <div class="product-slider">
    <div class="product-slider__header">
      <h2 class="product-slider__title">Просмотренные товары</h2>
      <div class="product-slider__nav">
        <button class="slider-btn slider-btn--prev">
          <svg width="10" height="20" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9 1L1 10L9 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
        <div class="slider-pagination"></div>
        <button class="slider-btn slider-btn--next">
          <svg width="10" height="20" viewBox="0 0 10 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1 1L9 10L1 19" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
    
    <div class="swiper product-slider__swiper">
      <div class="swiper-wrapper">
        <div v-for="product in cart.recentlyViewed" :key="product.id" class="swiper-slide">
          <ProductCard :product="product" />
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import Swiper from 'swiper'
import { Navigation, Pagination } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const cart = useCartStore()

onMounted(() => {
  new Swiper('.product-slider__swiper', {
    modules: [Navigation, Pagination],
    slidesPerView: 4,
    spaceBetween: 20,
    loop: true,
    navigation: {
      nextEl: '.slider-btn--next',
      prevEl: '.slider-btn--prev',
    },
    pagination: {
      el: '.slider-pagination',
      type: 'fraction',
    },
    breakpoints: {
      320: { slidesPerView: 1 },
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1280: { slidesPerView: 4 }
    }
  })
})
</script>

<style scoped>
.product-slider {
  margin-top: 100px;
}

.product-slider__header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 50px;
}

.product-slider__title {
  font-size: 30px;
  font-weight: 700;
}

.product-slider__nav {
  display: flex;
  align-items: center;
  gap: 20px;
}

.slider-btn {
  width: 50px;
  height: 50px;
  border-radius: 50%;
  background: var(--color-text-secondary);
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background 0.2s;
}

.slider-btn:hover {
  background: var(--color-text-main);
}

.slider-pagination {
  font-size: 18px;
  color: var(--color-text-secondary);
  font-family: var(--font-family-alt);
}

.product-slider__swiper {
  width: 100%;
  overflow: hidden;
}
</style>
