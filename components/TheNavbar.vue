<script setup>
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

const isMenuOpen = ref(false)
const auth = useAuthStore()
const { theme, toggleTheme } = useTheme()

async function handleLogout() {
  auth.logout()
  await navigateTo('/login')
}

</script>

<template>
  <nav class="main__nav nav">
    <a class="nav__logo logo" href="#top" aria-label="Skypro.Music">
      <NuxtImg 
        class="logo__image" 
        :src="theme === 'light' ? '/img/logo_modal.png' : '/img/logo.png'" 
        alt="Skypro.Music"
        width="114"
        height="17"
        placeholder
      />
    </a>
    <button
      type="button"
      class="nav__burger burger"
      :aria-expanded="isMenuOpen"
      aria-label="Открыть или закрыть меню"
      @click="isMenuOpen = !isMenuOpen"
    >
      <span class="burger__line"></span>
      <span class="burger__line"></span>
      <span class="burger__line"></span>
    </button>
    <div v-show="isMenuOpen" class="nav__menu menu">
      <ul class="menu__list">
        <li class="menu__item">
         <NuxtLink
           to="/"
           class="menu__link"
           @click="isMenuOpen = false"
          >
            Главное
          </NuxtLink>
        </li>
        <li class="menu__item">
          <NuxtLink
            to="/favorites" 
            class="menu__link" 
            @click="isMenuOpen = false"
          >
            Мои треки
          </NuxtLink>
        </li>
        <li class="menu__item">
          <button
            type="button"
            class="menu__link menu__link_button"
            @click="handleLogout"
          >
            Выйти
          </button>
        </li>
        <li class="menu__item">
          <button
            type="button"
            class="player__btn-theme"
            :aria-label="theme === 'dark' ? 'Включить светлую тему' : 'Включить тёмную тему'"
            @click="toggleTheme"
            >
            <NuxtImg 
              :src="theme === 'light' ? '/img/theme-light.png' : '/img/theme.png'" 
              alt="Сменить тему" 
              class="player__btn-theme-icon"
              width="20"
              height="20"
              placeholder
            />
          </button>
        </li>
      </ul>
    </div>
  </nav>
</template>
<style scoped>
.main__nav {
  width: 244px;
  background-color: var(--bg-sidebar);
  padding: 20px 0 20px 36px;
}
.nav__logo {
  display: block;
  width: 113.33px;
  height: 43px;
  padding: 13px 0;
  background-color: transparent;
  margin-bottom: 20px;
}
.logo__image {
  display: block;
  width: 113.33px;
  height: 17px;
}

.nav__burger {
  width: 20px;
  height: 36px;
  padding: 13px 0;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  background-color: transparent;
  border: none;
}

.nav__menu {
  display: block;
  visibility: visible;
}
.logo__image {
  width: 113.33px;
  height: 17px;
  color: var(--bg-main);
}
.burger__line {
  display: inline-block;
  width: 100%;
  height: 1px;
  background-color: var(--text-main);
}

.menu__list {
  padding: 18px 0 10px 0;
  list-style: none;
}

.menu__item {
  padding: 5px 0;
  margin-bottom: 16px;
}

.menu__link {
  color: var(--text-main);
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  text-decoration: none;
}
.menu__link_button {
  width: 100%;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  font: inherit;
  text-align: left;
  cursor: pointer;
}
.player__btn-theme {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
  padding: 0;
  background: transparent;
  border: none;
  cursor: pointer;
}

.player__btn-theme-icon {
  width: 20px;
  height: 20px;
  object-fit: contain;
  display: block;
}
</style>