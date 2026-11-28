export function getTokenExpiration(token) {
  try {
    const payload = token.split('.')[1]
    if (!payload) return null

    const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
    const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
    const bytes = Uint8Array.from(atob(paddedBase64), (character) => character.charCodeAt(0))
    const claims = JSON.parse(new TextDecoder().decode(bytes))

    return Number.isFinite(claims.exp) ? claims.exp * 1000 : null
  } catch {
    return null
  }
}

export function getUserFromToken(token) {
  const payload = token.split('.')[1]
  if (!payload) throw new Error('Token ma’lumotlari topilmadi.')

  const base64 = payload.replace(/-/g, '+').replace(/_/g, '/')
  const paddedBase64 = base64.padEnd(Math.ceil(base64.length / 4) * 4, '=')
  const bytes = Uint8Array.from(atob(paddedBase64), (character) => character.charCodeAt(0))
  const claims = JSON.parse(new TextDecoder().decode(bytes))

  if (!claims.id || !claims.sub || !['ADMIN', 'USER'].includes(claims.role)) {
    throw new Error('Token ma’lumotlari noto‘g‘ri.')
  }

  return {
    id: claims.id,
    email: claims.sub,
    name: claims.name,
    role: claims.role
  }
}

export function isTokenExpired(token) {
  const expiration = getTokenExpiration(token)
  return expiration === null || expiration <= Date.now()
}

export function clearAuth() {
  localStorage.removeItem('velox_token')
  localStorage.removeItem('velox_user')
  window.dispatchEvent(new Event('velox-user-changed'))
}
