<script setup>
import { computed, ref } from 'vue'

const props = defineProps({
  search: {
    type: String,
    default: '',
  },
  authors: { type: Array, default: () => [] },
  years: { type: Array, default: () => [] },
  genres: { type: Array, default: () => [] },
  author: { type: String, default: '' },
  year: { type: String, default: '' },
  genre: { type: String, default: '' },
})
const emit = defineEmits([
  'update:search',
  'update:author',
  'update:year',
  'update:genre',
  ])
  const openMenu = ref('')
const filters = computed(() => [
  {
    key: 'author',
    label: 'исполнителю',
    values: props.authors,
    selected: props.author,
    resetLabel: 'Все исполнители',
  },
  {
    key: 'year',
    label: 'году выпуска',
    values: props.years,
    selected: props.year,
    resetLabel: 'Все годы',
  },
  {
    key: 'genre',
    label: 'жанру',
    values: props.genres,
    selected: props.genre,
    resetLabel: 'Все жанры',
  },
])
function toggleMenu(key) {
  openMenu.value = openMenu.value === key ? '' : key
}
function selectValue(key, value) {
  emit(`update:${key}`, value)
  openMenu.value = ''
}
</script>
<template>
  <div class="filter-controls">
    <label class="centerblock__search search">
      <NuxtImg
        class="search__svg"
        src="/img/icon/search.svg"
        alt=""
        width="17"
        height="17"
        placeholder
      />
      <input
        class="search__text"
        type="search"
        placeholder="Поиск"
        :value="props.search"
        @input="emit('update:search', $event.target.value)"
      >
    </label>
    <slot name="title"></slot>
    <div class="centerblock__filter filter">
      <span class="filter__title">Искать по:</span>
      <div
        v-for="filter in filters"
        :key="filter.key"
        class="filter__group"
      >
      <button 
      type="button" 
      class="filter__button _btn-text"
      :class="{ filter__button_active: filter.selected }"
      :aria-expanded="openMenu === filter.key"
      @click="toggleMenu(filter.key)"
      >
        {{ filter.selected || filter.label }}
      </button>

    <div
      v-if="openMenu === filter.key"
      class="filter__options"
    >
      <button 
      type="button" 
      class="filter__option"
      @click="selectValue(filter.key, '')"
      >
        {{ filter.resetLabel }}
      </button>

      <button 
        v-for="value in filter.values"
        :key="value"
        type="button"
        class="filter__option"
        @click="selectValue(filter.key, value)"
      >
        {{ value }}
      </button>
    </div>
      </div>
    </div>
  </div>
</template>
<style scoped>
.filter-controls {
  width: 100%;
  min-width: 0;
}
.centerblock__search {
  width: 100%;
  border-bottom: 1px solid #4e4e4e;
  margin-bottom: 51px;
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
}
.search__svg {
  width: 17px;
  height: 17px;
  margin-right: 5px;
  stroke: #ffffff;
  fill: transparent;
}

.search__text {
  -webkit-box-flex: 100;
  -ms-flex-positive: 100;
  flex-grow: 100;
  background-color: transparent;
  border: none;
  padding: 13px 10px 14px;
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
}

.search__text::-webkit-input-placeholder {
  background-color: transparent;
  color: #ffffff;
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}

.search__text:-ms-input-placeholder {
  background-color: transparent;
  color: #ffffff;
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}

.search__text::-ms-input-placeholder {
  background-color: transparent;
  color: #ffffff;
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}

.search__text::placeholder {
  background-color: transparent;
  color: #ffffff;
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
}
.centerblock__filter {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  flex-direction: row;
  align-items: center;
  margin-bottom: 51px;
  gap: 10px;
}
.filter__title {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  margin-right: 15px;
}

.filter__button {
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 24px;
  color: #ffffff;
  background-color: transparent;
  border: 1px solid #ffffff;
  border-radius: 60px;
  padding: 6px 20px;
  color: #ffffff;
  cursor: pointer;
  transition: all 0.2s ease;
}

.filter__button:not(:last-child) {
  margin-right: 10px;
}
.filter__button:hover {
  border-color: #B672FF;
  color: #B672FF;
}
.filter__button_active {
  border-color: #AD61FF;
  color: #AD61FF;
}
.filter__group {
  position: relative;
}
.filter__options {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  z-index: 10;
  min-width: 200px;
  max-height: 260px;
  overflow-y: auto;
  padding: 8px;
  background: #2d2d2d;
  border: 1px solid #4e4e4e;
  border-radius: 8px;
}
.filter__option {
  display: block;
  width: 100%;
  padding: 8px 12px;
  color: #fff;
  text-align: left;
  background: transparent;
  border: 0;
  cursor: pointer;
}
.filter__option:hover {
  background: #414141;
}
</style>