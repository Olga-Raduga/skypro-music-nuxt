import { useAuthStore } from '~/stores/auth'

export default defineNuxtRouteMiddleware(() => {
  if (import.meta.server) return
  
  const auth = useAuthStore()
  auth.restoreSession?.()

  if (!auth.isAuthorized) {
    return navigateTo('/login')
  }
})