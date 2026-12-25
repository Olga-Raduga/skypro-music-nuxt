import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import {
  clearStoredSession,
  normalizeSession,
  readStoredSession,
  writeStoredSession,
} from '~/utils/auth-storage'

function getBrowserStorage() {
  return typeof window === 'undefined'
    ? null
    : window.localStorage
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref(null)
  const accessToken = ref('')
  const refreshToken = ref('')
  const isRestored = ref(false)

  const isAuthorized = computed(() => Boolean(accessToken.value))

  function saveSession(session) {
    const normalizedSession = normalizeSession(session)

    if (!normalizedSession) {
      return false
    }

    user.value = normalizedSession.user
    accessToken.value = normalizedSession.accessToken
    refreshToken.value = normalizedSession.refreshToken

    const storage = getBrowserStorage()

    if (storage) {
      writeStoredSession(storage, normalizedSession)
    }

    return true
  }

  function restoreSession() {
    if (isRestored.value) {
      return
    }

    const storage = getBrowserStorage()

    if (!storage) {
      isRestored.value = true
      return
    }

    const storedSession = readStoredSession(storage)

    if (storedSession) {
      user.value = storedSession.user
      accessToken.value = storedSession.accessToken
      refreshToken.value = storedSession.refreshToken
    }

    isRestored.value = true
  }

  function logout() {
    user.value = null
    accessToken.value = ''
    refreshToken.value = ''

    const storage = getBrowserStorage()

    if (storage) {
      clearStoredSession(storage)
    }
  }

  return {
    user,
    accessToken,
    refreshToken,
    isRestored,
    isAuthorized,
    saveSession,
    restoreSession,
    logout,
  }
})
