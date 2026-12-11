<script setup>
defineProps({
  error: {
    type: Object,
    default: () => ({}),
  },
})

function goHome() {
  clearError({ redirect: '/' })
}

useHead({ title: 'Ошибка' })
</script>

<template>
  <div class="error-page">
    <h1 class="error-page__code">{{ error.statusCode }}</h1>
    <p class="error-page__text">
      {{ error.statusMessage || 'Что-то пошло не так' }}
    </p>
    <button class="error-page__button" type="button" @click="goHome">
      На главную
    </button>
  </div>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  background: #181818;
  color: #fff;
  font-family: 'Montserrat', sans-serif;
}
.error-page__code {
  margin: 0;
  font-size: 96px;
  font-weight: 400;
}
.error-page__text {
  margin: 0;
  color: #b672ff;
}
.error-page__button {
  padding: 12px 32px;
  border: 1px solid #fff;
  border-radius: 60px;
  background: transparent;
  color: #fff;
  cursor: pointer;
}
</style>