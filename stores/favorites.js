import { defineStore } from 'pinia'
import { computed, ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

const API_URL = 'https://webdev-music-003b5b991590.herokuapp.com'

export const useFavoritesStore = defineStore('favorites', () => {
  const auth = useAuthStore()

  const favoriteTracks = ref([])
  const isLoading = ref(false)
  const errorMessage = ref('')

  const favoriteIds = computed(() => {
    return new Set(favoriteTracks.value.map((track) => String(track._id)))
  })

  function isFavorite(trackId) {
    return favoriteIds.value.has(String(trackId))
  }

   async function fetchWithAuth(url, options = {}) {
    auth.restoreSession?.()
    if (!auth.accessToken) {
      throw new Error('Требуется авторизация')
    }

    try {
      return await $fetch(url, {
        ...options,
        headers: {
          ...options.headers,
          Authorization: `Bearer ${auth.accessToken}`,
        },
      })
    } catch (err) {
      const status = err?.response?.status ?? err?.statusCode ?? err?.status

      if (status === 401 && auth.refreshToken) {
        const refreshRes = await $fetch(`${API_URL}/user/token/refresh/`, {
          method: 'POST',
          body: { refresh: auth.refreshToken },
        })

        auth.saveSession({
          user: auth.user,
          accessToken: refreshRes.access,
          refreshToken: auth.refreshToken,
        })

        return await $fetch(url, {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${auth.accessToken}`,
          },
        })
      }
      throw err
    }
  }

  async function loadFavorites() {
    if (!auth.isAuthorized) {
      favoriteTracks.value = []
      return
    }

    isLoading.value = true
    errorMessage.value = ''
    try {
      const response = await fetchWithAuth(`${API_URL}/catalog/track/favorite/all/`)
      favoriteTracks.value = Array.isArray(response?.data) ? response.data : []
    } catch {
      errorMessage.value = 'Не удалось загрузить избранные треки'
    } finally {
      isLoading.value = false
    }
  }

  async function toggleFavorite(track) {
    if (!auth.isAuthorized) {
      await navigateTo('/login')
      return
    }

    errorMessage.value = ''
    const trackId = String(track._id)
    const currentlyLiked = isFavorite(trackId)
    const previousTracks = [...favoriteTracks.value]

    if (currentlyLiked) {
      favoriteTracks.value = favoriteTracks.value.filter(
        (item) => String(item._id) !== trackId,
      )
    } else {
      favoriteTracks.value = [...favoriteTracks.value, track]
    }

    try {
      await fetchWithAuth(`${API_URL}/catalog/track/${trackId}/favorite/`, {
        method: currentlyLiked ? 'DELETE' : 'POST',
      })
    } catch {
        favoriteTracks.value = previousTracks
        errorMessage.value = 'Не удалось обновить избранное. Попробуйте позже.'
    setTimeout(() => {
      errorMessage.value = ''
    }, 4000)
    }
  }

  function clearFavorites() {
    favoriteTracks.value = []
  }

  return {
    favoriteTracks,
    isLoading,
    errorMessage,
    isFavorite,
    loadFavorites,
    toggleFavorite,
    clearFavorites,
  }
})