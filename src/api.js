import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json'
  }
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('velox_token')?.trim()

  if (token) {
    config.headers.Authorization = token.startsWith('Bearer ')
      ? token
      : `Bearer ${token}`
  }

  return config
})

// API xizmatlari
export const usersApi = api
export const productsApi = api
export const ordersApi = api
export const notificationsApi = api

// Serverdan kelgan massivni ajratib olish
export function normalizeListResponse(data) {
  if (Array.isArray(data)) return data
  if (Array.isArray(data?.data)) return data.data
  if (Array.isArray(data?.items)) return data.items
  if (Array.isArray(data?.content)) return data.content
  if (Array.isArray(data?.result)) return data.result

  return []
}

export function resolveAssetUrl(value) {
  const rawValue =
    typeof value === 'object' && value !== null
      ? value.url || value.path || value.image || value.imageUrl || ''
      : value

  if (typeof rawValue !== 'string' || !rawValue.trim()) return ''

  const raw = rawValue.trim()
  if (/^(?:data|blob):/i.test(raw)) return raw

  const apiBase = import.meta.env.VITE_API_BASE_URL || '/api'

  try {
    if (/^https?:\/\//i.test(raw)) {
      const url = new URL(raw)
      const isLocalBackend = ['localhost', '127.0.0.1', '0.0.0.0'].includes(url.hostname)

      if (!isLocalBackend) return url.toString()

      if (/^https?:\/\//i.test(apiBase)) {
        const apiUrl = new URL(apiBase)
        return `${apiUrl.origin}${url.pathname}${url.search}${url.hash}`
      }

      return `${url.pathname}${url.search}${url.hash}`
    }

    if (raw.startsWith('//')) {
      const protocol = typeof window !== 'undefined' ? window.location.protocol : 'http:'
      return `${protocol}${raw}`
    }

    if (raw.startsWith('/')) return raw
    if (/^https?:\/\//i.test(apiBase)) {
      return new URL(raw, new URL(apiBase)).toString()
    }
    return `/api/${raw.replace(/^\.?\/*/, '')}`
  } catch {
    return raw
  }
}

export function normalizeProduct(product) {
  if (!product || typeof product !== 'object') return product

  const image = resolveAssetUrl(
    product.image || product.imageUrl || product.photoUrl || product.url
  )

  return { ...product, image }
}

export function normalizeProductList(data) {
  return normalizeListResponse(data).map(normalizeProduct)
}

// Xatoliklarni aniqlash
export function resolveApiError(error, fallbackMessage) {
  const status = error?.response?.status

  const detail =
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.response?.data?.detail ||
    error?.message

  if (status) {
    return `${fallbackMessage} (HTTP ${status})${detail ? `: ${detail}` : ''}`
  }

  return detail || fallbackMessage
}

export default api