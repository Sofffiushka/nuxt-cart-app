import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface CartItem {
  id: number
  name: string
  sku: string
  description: string
  price: number
  quantity: number
  image: string
}

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([
    {
      id: 1,
      name: 'Вытяжное устройство G2H',
      sku: 'G2H1065',
      description: '12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия',
      price: 12644,
      quantity: 1,
      image: '/images/product-1.png'
    },
    {
      id: 2,
      name: 'Вытяжное устройство BXC',
      sku: 'G2H1065',
      description: '12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия',
      price: 12644,
      quantity: 2,
      image: '/images/product-2.png'
    },
    {
      id: 3,
      name: 'Вытяжное устройство GHN',
      sku: 'G2H1065',
      description: '12-72/168 м3/ч / гидрорегулируемый расход / от датчика присутствия',
      price: 12644,
      quantity: 1,
      image: '/images/product-3.png'
    }
  ])

  const installationEnabled = ref(false)
  
  const recentlyViewed = ref([
    { id: 4, name: 'BXC', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-2.png' },
    { id: 5, name: 'G2H', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-1.png' },
    { id: 6, name: 'GHN', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-3.png' },
    { id: 7, name: 'TDA', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-4.png' },
    { id: 8, name: 'VBP', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-1.png' },
    { id: 9, name: 'VXC', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-2.png' },
    { id: 10, name: 'DXA', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-3.png' },
    { id: 11, name: 'GHN-2', priceRange: '6 848 ₽ - 56 584 ₽', priceUSD: '77.60 € - 643.86 €', image: '/images/slider-4.png' }
  ])

  const totalItems = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0))
  const totalPrice = computed(() => items.value.reduce((sum, item) => sum + item.price * item.quantity, 0))
  const installationPrice = computed(() => installationEnabled.value ? 2000 : 0)
  const grandTotal = computed(() => totalPrice.value + installationPrice.value)

  function removeItem(id: number) {
    items.value = items.value.filter(item => item.id !== id)
  }

  function updateQuantity(id: number, delta: number) {
    const item = items.value.find(item => item.id === id)
    if (item) {
      item.quantity = Math.max(1, item.quantity + delta)
    }
  }

  function toggleInstallation() {
    installationEnabled.value = !installationEnabled.value
  }

  function clearCart() {
    items.value = []
  }

  function addItem(product: any) {
    // Извлекаем первое число из строки цены (минимальное значение диапазона)
    const priceStr = product.priceRange.split('-')[0].replace(/\s/g, '').replace(/\D/g, '')
    const price = parseInt(priceStr) || 0

    const existingItem = items.value.find(item => item.id === product.id)
    if (existingItem) {
      existingItem.quantity++
    } else {
      items.value.push({
        id: product.id,
        name: product.name,
        sku: 'SKU' + product.id,
        description: product.description || 'Многофункциональное вытяжное устройство',
        price: price,
        quantity: 1,
        image: product.image
      })
    }
  }

  async function checkout() {
    try {
      await $fetch('/api/order', {
        method: 'POST',
        body: {
          items: items.value,
          totalItems: totalItems.value,
          totalPrice: totalPrice.value,
          installation: installationEnabled.value
        }
      })
      alert('Заказ успешно оформлен!')
      clearCart()
    } catch (error) {
      alert('Ошибка при оформлении заказа')
    }
  }

  return {
    items,
    installationEnabled,
    recentlyViewed,
    totalItems,
    totalPrice,
    installationPrice,
    grandTotal,
    removeItem,
    updateQuantity,
    toggleInstallation,
    clearCart,
    addItem,
    checkout
  }
})
