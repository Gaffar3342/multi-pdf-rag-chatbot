import axios, { type AxiosError, type AxiosInstance } from 'axios'
import { API_BASE_URL } from '@/constants/api'

/* Create Axios instance */
const api: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

/* Request interceptor */
api.interceptors.request.use(
  (config) => {
    // Add any auth tokens if needed
    const token = localStorage.getItem('authToken')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

/* Response interceptor */
api.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    // Handle global errors
    if (error.response?.status === 401) {
      // Clear token and redirect to login if needed
      localStorage.removeItem('authToken')
    }

    // Return the error for component-level handling
    return Promise.reject(error)
  }
)

export default api

/* Type-safe error handler */
export const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    if (error.response) {
      return error.response.data?.message || error.message || 'An error occurred'
    }
    if (error.message === 'Network Error') {
      return 'Network error. Please check your connection.'
    }
    return error.message || 'An error occurred'
  }
  return 'An unexpected error occurred'
}
