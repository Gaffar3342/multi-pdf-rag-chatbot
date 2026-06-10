import api, { getErrorMessage } from './api'
import type { ChatResponse } from '@/types'
import { API_ENDPOINTS } from '@/constants/api'

/* Chat API Service */
export const chatService = {
  /**
   * Send a chat message and get AI response
   * @param question The user's question
   * @returns Promise with AI response
   */
  async sendMessage(question: string): Promise<string> {
    try {
      const response = await api.post<ChatResponse>(API_ENDPOINTS.CHAT, {
        question,
      })

      if (!response.data || !response.data.answer) {
        throw new Error('Invalid response from server')
      }

      return response.data.answer
    } catch (error) {
      const errorMessage = getErrorMessage(error)
      throw new Error(errorMessage)
    }
  },

  /**
   * Test the search functionality
   * @returns Promise with test search results
   */
  async testSearch(): Promise<string[]> {
    try {
      const response = await api.get(API_ENDPOINTS.TEST_SEARCH)
      return response.data?.results || []
    } catch (error) {
      const errorMessage = getErrorMessage(error)
      throw new Error(errorMessage)
    }
  },
}
