import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 8000,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jobPortalToken')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

api.interceptors.response.use((response) => response, (error) => Promise.reject(new Error(error.response?.data?.message || error.message || 'The API request failed.')))

export default api
