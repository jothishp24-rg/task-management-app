import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api',
})

// Attach the JWT to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('taskflow_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Expired/invalid token -> clear session and go to login
api.interceptors.response.use(
  (res) => res,
  (err) => {
    const url = err.config?.url || ''
    const isAuthCall = url.includes('/auth/login') || url.includes('/auth/register')
    if (err.response?.status === 401 && !isAuthCall) {
      localStorage.removeItem('taskflow_token')
      localStorage.removeItem('taskflow_user')
      window.dispatchEvent(new Event('taskflow:logout'))
    }
    return Promise.reject(err)
  }
)

export const errorMessage = (err) =>
  err.response?.data?.message ||
  (err.request ? 'Cannot reach the server. Is the backend running on port 8080?' : 'Something went wrong')

export default api
