import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useCartStore = defineStore('cart', () => {
  const cartItems = ref([])

  const cartCount = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.quantity, 0)
  })

  const cartTotal = computed(() => {
    return cartItems.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  })

  const getItemQuantity = (productId) => {
    const item = cartItems.value.find(i => i.productId === productId)
    return item ? item.quantity : 0
  }

  const addToCart = (product, quantity = 1) => {
    const existingItem = cartItems.value.find(item => item.productId === product.id)
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartItems.value.push({
        productId: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        specifications: product.specifications,
        quantity
      })
    }
  }

  const updateQuantity = (productId, quantity) => {
    const item = cartItems.value.find(item => item.productId === productId)
    if (item) {
      if (quantity <= 0) {
        removeFromCart(productId)
      } else {
        item.quantity = quantity
      }
    }
  }

  const removeFromCart = (productId) => {
    const index = cartItems.value.findIndex(item => item.productId === productId)
    if (index > -1) {
      cartItems.value.splice(index, 1)
    }
  }

  const clearCart = () => {
    cartItems.value = []
  }

  return {
    cartItems,
    cartCount,
    cartTotal,
    getItemQuantity,
    addToCart,
    updateQuantity,
    removeFromCart,
    clearCart
  }
})
