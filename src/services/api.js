import axios from 'axios'

/**
 * Single configured Axios instance used by every service module.
 * Base URL comes from the environment so this file never needs to
 * change between local/staging/production.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  timeout: 15000,
})

// Attach auth token once AuthContext exists.
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('abheepay_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Centralized error handling hook — expand once real endpoints exist
// (e.g. redirect to /login on 401).
api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error),
)

export default api
