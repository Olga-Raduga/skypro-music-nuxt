<script setup>
import { computed, ref } from 'vue'
import FilterControls from '~/components/FilterControls.vue'

const props = defineProps({
  error: {
    type: Object,
    default: () => ({}),
  },
})

const searchQuery = ref('')

const isNotFound = computed(() => Number(props.error?.statusCode) === 404)

const title = computed(() =>
  isNotFound.value ? 'Страница не найдена' : 'Произошла ошибка',
)

const description = computed(() =>
  isNotFound.value
    ? 'Возможно, она была удалена или перенесена на другой адрес'
    : props.error?.statusMessage || 'Что-то пошло не так. Попробуйте вернуться на главную.',
)

useHead({
  title: () => `${props.error?.statusCode || 404} — Skypro.Music`,
})

function handleGoHome() {
  clearError({ redirect: '/' })
}

useHead({ title: 'Ошибка' })
</script>

<template>
  <NuxtLayout>
    <section class="main__centerblock centerblock error-centerblock">
      <FilterControls
        :search="searchQuery"
        @update:search="searchQuery = $event"
      />
      <div class="error-page__content">
        <p class="error-page__code">
          {{ props.error?.statusCode || 404 }}
        </p>

        <div class="error-page__title-row">
          <h1 class="error-page__title">
            {{ title }}
          </h1>
          <img
            v-if="isNotFound"
            class="error-page__smile"
            src="/img/icon/smile-crying.png"
            alt=""
          >
        </div>

        <p class="error-page__description">
          {{ description }}
        </p>

        <button
          type="button"
          class="error-page__button"
          @click="handleGoHome"
        >
          Вернуться на главную
        </button>
      </div>

    </section>

  </NuxtLayout>
  
</template>

<style scoped>
.error-centerblock {
  display: flex;
  flex-direction: column;
}
.error-centerblock :deep(.centerblock__filter) {
  display: none;
}
.error-page__content {
  flex: 1;
  max-width: 431px;
  margin: 0 auto;
  padding: 10px 16px 100px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  
}
.error-page__code {
  margin: 0 0 4px;
  font-size: 160px;
  font-weight: 400;
  line-height: 1;
  color: var(--text-main);
  font-family: 'Montserrat', sans-serif;
}
.error-page__title-row {
  margin: 0 0 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.error-page__title {
  margin: 0;
  font-size: 32px;
  font-weight: 400;
  line-height: 40px;
  color: var(--text-main);
}

.error-page__smile {
  width: 52px;
  height: 52px;
  object-fit: contain;
}

.error-page__description {
  margin: 0 0 36px;
  max-width: 280px;
  font-size: 18px;
  line-height: 24px;
  color: #4e4e4e;
}
.error-page__button {
  width: 278px;
  max-width: 100%;
  height: 52px;
  border: none;
  border-radius: 6px;
  background-color: #580ea2;
  color: #ffffff;
  font-family: inherit;
  font-size: 18px;
  line-height: 24px;
  cursor: pointer;
  transition: background-color 0.2s ease;
}
.error-page__button:hover {
  background-color: #3f007d;
}

.error-page__button:active {
  background-color: #271a58;
}

@media (max-width: 600px) {
  .error-page__code {
    font-size: 110px;
  }

  .error-page__title {
    font-size: 24px;
    line-height: 32px;
  }

  .error-page__smile {
    width: 36px;
    height: 36px;
  }
}
:deep(.sidebar__list) {
  display: none;
}
</style>