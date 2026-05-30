import { mockBrandStory, mockContactInfo, mockFAQs } from '../data/mock.js'

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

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
