import { onMounted } from 'vue'

const storageKey = 'skypro-music-favorites'

export const useFavorites = () => {
  const favoriteIds = useState('skypro-music-favorite-ids', () => [])
  const isLoaded = useState('skypro-music-favorites-loaded', () => false)
  if (import.meta.client && !isLoaded.value) {
    onMounted(() => {
      if (isLoaded.value) return
      
      try {
        const saved = localStorage.getItem(storageKey)
        const parsed = saved ? JSON.parse(saved) : []
        favoriteIds.value = Array.isArray(parsed)
          ? [...new Set(parsed.map(String))]
          : []
      } catch (error) {
        console.error('Не удалось загрузить список избранного', error)
        favoriteIds.value = []
      }
      isLoaded.value = true
    })
  }
  function isFavorite(id) {
    return favoriteIds.value.includes(String(id))
  }
  function toggleFavorite(id) {
    if (id === null || id === undefined) return
    const stringId = String(id)
    favoriteIds.value = isFavorite(stringId)
      ? favoriteIds.value.filter((favoriteId) => favoriteId !== stringId)
      : [...favoriteIds.value, stringId]
    if (import.meta.client) {
      try {
        localStorage.setItem(storageKey, JSON.stringify(favoriteIds.value))
      } catch (error) {
        console.error('Не удалось сохранить список избранного', error)
      }
    }
  }
  return { favoriteIds, isFavorite, toggleFavorite }
}