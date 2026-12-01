<script setup>
const props = defineProps({
  search: {
    type: String,
    default: '',
  },
})
const emit = defineEmits(['update:search'])
</script>
<template>
  <div class="filter-controls">
    <label class="centerblock__search search">
      <img
        class="search__svg"
        src="/img/icon/search.svg"
        alt=""
      >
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
      <button type="button" class="filter__button _btn-text">
        исполнителю
      </button>
      <button type="button" class="filter__button _btn-text">
        году выпуска
      </button>
      <button type="button" class="filter__button _btn-text">
        жанру
      </button>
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
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
  -webkit-box-align: center;
  -ms-flex-align: center;
  align-items: center;
  margin-bottom: 51px;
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
</style>