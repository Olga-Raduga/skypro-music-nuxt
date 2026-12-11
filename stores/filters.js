import { defineStore } from 'pinia'

export const useFiltersStore = defineStore('filters', {
  state: () => ({
    search: '',
    author: '',
    year: '',
    genre: '',
  }),
  actions: {
    setFilter(key, value) {
      this[key] = value
    },
    reset() {
      this.search = ''
      this.author = ''
      this.year = ''
      this.genre = ''
    },
    apply(tracks) {
      const query = this.search.trim().toLocaleLowerCase('ru-RU')
      return tracks.filter((track) => {
        const text = `${track.name ?? ''} ${track.author ?? ''}`
          .toLocaleLowerCase('ru-RU')
        const year = String(track.release_date ?? '').slice(0, 4)
        const trackGenres = Array.isArray(track.genre) ? track.genre : []
        return (
          text.includes(query) &&
          (!this.author || track.author === this.author) &&
          (!this.year || year === this.year) &&
          (!this.genre || trackGenres.includes(this.genre))
        )
      })
    },
  },
})