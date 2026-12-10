<script setup>
import { ref } from 'vue'

definePageMeta({ layout: 'auth', title: 'Вход' })

const email = ref('')
const password = ref('')
const isLoading = ref(false)
const formError = ref('')

async function submit() {
  formError.value = ''

  // Простая валидация на клиенте
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
    formError.value = 'Введите корректный e-mail'
    return
  }
  if (password.value.length < 6) {
    formError.value = 'Пароль должен быть не короче 6 символов'
    return
  }

  isLoading.value = true
  try {
    const res = await $fetch(
      'https://webdev-music-003b5b991590.herokuapp.com/user/login/',
      {
        method: 'POST',
        body: { email: email.value, password: password.value },
      },
    )
    const token = res?.access?.token ?? res?.token
    if (!token) throw new Error('Некорректный ответ сервера')

    // Токен сохраняем — он понадобится для запросов к API
    localStorage.setItem('skypro-music-token', token)

    // Редирект без перезагрузки страницы
    await navigateTo('/', { replace: true })
  } catch {
    // Ошибка API -> показываем страницу ошибки через showError
    showError({
      statusCode: 401,
      statusMessage: 'Не удалось войти. Проверьте e-mail и пароль.',
    })
  } finally {
    isLoading.value = false
  }
}
</script>

<template>
  <form class="auth-form" @submit.prevent="submit">
    <h1 class="auth-form__title">Вход</h1>
    <input v-model="email" class="auth-form__input" type="text" placeholder="E-mail" />
    <input v-model="password" class="auth-form__input" type="password" placeholder="Пароль" />
    <p v-if="formError" class="auth-form__error">{{ formError }}</p>
    <button class="auth-form__button" type="submit" :disabled="isLoading">
      {{ isLoading ? 'Входим…' : 'Войти' }}
    </button>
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
  background: #1f1f1f;
  border-radius: 12px;
}
.auth-form__title {
  margin: 0;
  font-weight: 400;
  text-align: center;
}
.auth-form__input {
  padding: 12px 16px;
  border-radius: 8px;
  border: 1px solid #4e4e4e;
  background: #181818;
  color: #fff;
}
.auth-form__error {
  margin: 0;
  color: #ff6b6b;
  font-size: 14px;
}
.auth-form__button {
  padding: 12px;
  border: none;
  border-radius: 8px;
  background: #ad61ff;
  color: #fff;
  cursor: pointer;
}
.auth-form__button:disabled {
  opacity: 0.6;
  cursor: default;
}
</style>