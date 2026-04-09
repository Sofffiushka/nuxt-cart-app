import { defineStore } from 'pinia'

export interface CartItem {
  id: number
  name: string
  sku: string
  description: string
  price: number
  quantity: number
  image: string
}

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: [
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
    ] as CartItem[],
    installationEnabled: false,
    recentlyViewed: [
      { id: 4, name: 'BXC', priceRange: '6 848 \u20BD - 56 584 \u20BD', priceUSD: '77.60 \u20AC - 643.86 \u20AC', image: '/images/slider-2.png' },
      { id: 5, name: 'G2H', priceRange: '6 848 \u20BD - 56 584 \u20BD', priceUSD: '77.60 \u20AC - 643.86 \u20AC', image: '/images/slider-1.png' },
      { id: 6, name: 'GHN', priceRange: '6 848 \u20BD - 56 584 \u20BD', priceUSD: '77.60 \u20AC - 643.86 \u20AC', image: '/images/slider-3.png' },
      { id: 7, name: 'TDA', priceRange: '6 848 \u20BD - 56 584 \u20BD', priceUSD: '77.60 \u20AC - 643.86 \u20AC', image: '/images/slider-4.png' }
    ]
  }),
  getters: {
    totalItems: (state) => state.items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: (state) => state.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    installationPrice: (state) => {
      // Пример цены установки: 10% от стоимости или фиксированная сумма
      return state.installationEnabled ? 2000 : 0
    },
    grandTotal(): number {
      return this.totalPrice + this.installationPrice
    }
  },
  actions: {
    removeItem(id: number) {
      this.items = this.items.filter(item => item.id !== id)
    },
    updateQuantity(id: number, delta: number) {
      const item = this.items.find(item => item.id === id)
      if (item) {
        item.quantity = Math.max(1, item.quantity + delta)
      }
    },
    toggleInstallation() {
      this.installationEnabled = !this.installationEnabled
    },
    clearCart() {
      this.items = []
    }
  }
})
