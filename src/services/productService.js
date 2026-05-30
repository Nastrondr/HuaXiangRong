import { mockProducts, mockCategories, mockReviews, mockRecipes, mockHomeReasons, mockBrandStory, mockContactInfo, mockFAQs } from '../data/mock.js'

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const productService = {
  async getProducts(categoryId = 'all') {
    await delay(100)
    if (categoryId === 'all') {
      return [...mockProducts]
    }
    return mockProducts.filter(p => p.category === categoryId)
  },

  async getFeaturedProducts() {
    await delay(100)
    return mockProducts.filter(p => p.isFeatured)
  },

  async getProductById(id) {
    await delay(100)
    return mockProducts.find(p => p.id === id) || null
  },

  async getProductsByCategory(category) {
    await delay(100)
    if (category === 'all') {
      return [...mockProducts]
    }
    return mockProducts.filter(p => p.category === category)
  },

  async getCategories() {
    await delay(100)
    return [...mockCategories]
  },

  async getReviews(productId) {
    await delay(100)
    return [...mockReviews]
  },

  async getRecipes() {
    await delay(100)
    return [...mockRecipes]
  },

  async getHomeReasons() {
    await delay(100)
    return [...mockHomeReasons]
  }
}

export const brandService = {
  async getBrandStory() {
    await delay(100)
    return { ...mockBrandStory }
  },

  async getContactInfo() {
    await delay(100)
    return { ...mockContactInfo }
  },

  async getFAQs() {
    await delay(100)
    return [...mockFAQs]
  }
}
