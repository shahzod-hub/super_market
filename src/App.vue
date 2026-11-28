<template>
  <NotificationToast />
  <RouterView />
</template>

<script setup>
import { onMounted, onUnmounted } from 'vue'
import { RouterView, useRouter } from 'vue-router'
import NotificationToast from './components/NotificationToast.vue'
import { useNotification } from './composables/useNotification.js'
import { getUserScope } from './userScope.js'
import { clearAuth, getTokenExpiration, getUserFromToken } from './auth.js'

const router = useRouter()
const { addNotification } = useNotification()
let sessionExpiryTimer

function enforceSessionExpiration() {
  window.clearTimeout(sessionExpiryTimer)
  const token = localStorage.getItem('velox_token')
  if (!token) return

  const expiresAt = getTokenExpiration(token)
  if (!expiresAt || expiresAt <= Date.now()) {
    clearAuth()
    if (router.currentRoute.value.name !== 'signIn') {
      router.replace({ name: 'signIn' })
    }
    return
  }

  sessionExpiryTimer = window.setTimeout(
    enforceSessionExpiration,
    Math.min(expiresAt - Date.now(), 2147483647)
  )
}

onMounted(() => {
  try {
    const oauthToken = new URLSearchParams(window.location.hash.slice(1)).get('oauth_token')
    if (oauthToken) {
      const token = decodeURIComponent(oauthToken)
      const user = getUserFromToken(token)
      localStorage.setItem('velox_token', token)
      localStorage.setItem('velox_user', JSON.stringify(user))
      window.dispatchEvent(new Event('velox-user-changed'))
      window.history.replaceState({}, document.title, window.location.pathname)
    }
  } catch (error) {
    console.error('Google OAuth javobini qayta ishlashda xato:', error)
  }

  window.addEventListener('velox-user-changed', enforceSessionExpiration)
  window.addEventListener('storage', enforceSessionExpiration)
  enforceSessionExpiration()

  try {
    const seedKey = `velox_notification_test_seeded:${getUserScope()}`
    if (!import.meta.env.DEV || localStorage.getItem(seedKey)) return

    addNotification('Xush kelibsiz!', 'Tizimga muvaffaqiyatli kirdingiz.', 'info')
    addNotification('Mahsulot qo‘shildi', 'Mahsulot savatga qo‘shildi.', 'success')
   
    localStorage.setItem(seedKey, 'true')
  } catch (error) {
    console.error('Sinov bildirishnomalarini yaratishda xato:', error)
  }
})

onUnmounted(() => {
  window.clearTimeout(sessionExpiryTimer)
  window.removeEventListener('velox-user-changed', enforceSessionExpiration)
  window.removeEventListener('storage', enforceSessionExpiration)
})
</script>