import { onMounted } from 'vue'

export function useTheme() {
  const theme = useState('app-theme', () => 'dark')

  function applyTheme(nextTheme) {
    theme.value = nextTheme
    if (import.meta.client) {
      document.documentElement.classList.toggle('theme-light', nextTheme === 'light')
      localStorage.setItem('skypro-theme', nextTheme)
    }
  }

  function toggleTheme() {
    applyTheme(theme.value === 'dark' ? 'light' : 'dark')
  }

  onMounted(() => {
    const saved = localStorage.getItem('skypro-theme')
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved)
    }
  })

  return {
    theme,
    toggleTheme,
  }
}