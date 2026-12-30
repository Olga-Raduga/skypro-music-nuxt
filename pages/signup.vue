<script setup>
import { ref } from 'vue'
import { useAuthStore } from '~/stores/auth'

definePageMeta({
  layout: 'auth',
  title: 'Регистрация',
})

const auth = useAuthStore()

const email = ref('')
const password = ref('')
const passwordRepeat = ref('')
const isLoading = ref(false)
const formError = ref('')

async function submit() {
  formError.value = ''

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    formError.value = 'Введите корректный e-mail'
    return
  }
  if (password.value.trim().length < 6) {
    formError.value = 'Пароль должен быть не короче 6 символов'
    return
  }
  if (password.value !== passwordRepeat.value) {
    formError.value = 'Пароли не совпадают'
    return
  }

  isLoading.value = true
  try {
    const emailNormalized = email.value.trim().toLowerCase()
    const cleanBase = emailNormalized.split('@')[0].replace(/[^a-z0-9_.+-]/g, '')
    const username = `user_${cleanBase || Date.now()}`

    // 1. Регистрируем пользователя
    await $fetch(
      'https://webdev-music-003b5b991590.herokuapp.com/user/signup/',
      {
        method: 'POST',
        body: {
          username,
          email: emailNormalized,
          password: password.value,
        },
      },
    )

    // 2. Получаем токены
    const tokenResponse = await $fetch(
      'https://webdev-music-003b5b991590.herokuapp.com/user/token/',
      {
        method: 'POST',
        body: { 
          email: emailNormalized, 
          password: password.value, 
        },
      },
    )

     const access = tokenResponse?.access
     const refresh = tokenResponse?.refresh

     if (!access || !refresh) {
      throw new Error('API не вернул токены')
     }

     auth.saveSession({
      user: {
        email: emailNormalized,
        username,
      },
      accessToken: access,
      refreshToken: refresh,
    })

    await navigateTo('/', { replace: true })
  } catch (err) {
    const status = err?.response?.status ?? err?.statusCode ?? err?.status
    const data = err?.response?._data ?? err?.data ?? {}
    const errors = data?.errors


    if (errors && typeof errors === 'object') {
      const field = Object.keys(errors)[0]
      formError.value = errors[field]?.[0] || 'Проверьте введённые данные'
    } else if (status === 403 || status === 412) {
      formError.value = data?.message || 'Пользователь с таким e-mail уже зарегистрирован'
    } else if (status === 400) {
      formError.value = data?.message || 'Проверьте корректность почты и пароля'
    } else {
      formError.value = data?.message || 'Сервер недоступен. Попробуйте позже'
    }
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form
    class="auth-form"
    @submit.prevent="submit"
  >
    <NuxtLink
      to="/"
      class="auth-form__logo-link"
    >
      <img
        class="auth-form__logo"
        src="/img/logo_modal.svg"
        alt="Skypro Music"
      >
    </NuxtLink>

    <div class="auth-form__inputs">
      
      <input
        v-model="email"
        class="auth-form__input"
        type="email"
        placeholder="Почта"
        autocomplete="email"
      >
      <input
        v-model="password"
        class="auth-form__input"
        type="password"
        placeholder="Пароль"
        autocomplete="new-password"
      >
      <input
        v-model="passwordRepeat"
        class="auth-form__input"
        type="password"
        placeholder="Подтвердите пароль"
        autocomplete="new-password"
      >
    </div>

    <p
      v-if="formError"
      class="auth-form__error"
    >
      {{ formError }}
    </p>

    <div class="auth-form__buttons">
      <button
        class="auth-form__button auth-form__button_enter"
        type="submit"
        :disabled="isLoading"
      >
        {{ isLoading ? 'Регистрируем…' : 'Зарегистрироваться' }}
      </button>

      <NuxtLink
        to="/login"
        class="auth-form__button auth-form__button_signup"
      >
        Войти
      </NuxtLink>
    </div>
  </form>
</template>

<style scoped>
.auth-form {
  width: 100%;
  max-width: 400px;
  padding: 40px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  background: #ffffff;
  border-radius: 12px;
  box-sizing: border-box;
}

.auth-form__logo-link {
  margin-bottom: 34px;
  display: inline-flex;
  justify-content: center;
}

.auth-form__logo {
  width: 140px;
  height: 21px;
  object-fit: contain;
}

.auth-form__inputs {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 40px;
  margin-bottom: 20px;
}

.auth-form__input {
  padding: 8px 1px;
  border: none;
  background: transparent;
  border-bottom: 1px solid #D0CECE;
  color: #000000;
  font-size: 18px;
  line-height: 24px;
  outline: none;
}

.auth-form__input::placeholder {
  color: #d0cece;
  font-size: 18px;
  line-height: 24px;
}

.auth-form__error {
  margin: 0;
  color: #d93025;
  font-size: 14px;
}

.auth-form__buttons {
  width: 100%;
  margin-top: 40px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.auth-form__button {
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #580EA2;
  color: #fff;
  cursor: pointer;
  font-size: 18px;
  text-decoration: none;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-form__button_enter:hover:not(:disabled) {
  background-color: #3f007d;
}

.auth-form__button_enter:active:not(:disabled) {
  background-color: #271a58;
}

.auth-form__button:disabled {
  opacity: 0.6;
  cursor: default;
}

.auth-form__button_signup {
  border: 1px solid #D0CECE;
  background-color: transparent;
  color: #000000;
  box-sizing: border-box;
}

.auth-form__button_signup:hover {
  background-color: #f4f5f6;
}

.auth-form__button_signup:active {
  background-color: #d9d9d9;
}
</style>