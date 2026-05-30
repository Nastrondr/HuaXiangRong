import { createMockOrder, getMockOrderById } from '../data/mock.js'

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export const orderService = {
  async createOrder(orderData) {
    await delay(500)
    return createMockOrder(orderData)
  },

  async getOrderById(orderId) {
    await delay(100)
    return getMockOrderById(orderId)
  }
}
