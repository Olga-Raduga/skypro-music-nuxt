import { mount } from '@vue/test-utils'
import FilterControls from '~/components/FilterControls.vue'

function createWrapper() {
  return mount(FilterControls, {
    props: {
      search: '',
      author: '',
      year: '',
      genre: '',
      authors: ['Winniethemoog'],
      years: ['1991'],
      genres: ['Metal'],
    },
  })
}

describe('FilterControls', () => {
  it('emits entered search text', async () => {
    const wrapper = createWrapper()

    await wrapper
      .find('.search__text')
      .setValue('Metal')

    expect(
      wrapper.emitted('update:search'),
    ).toEqual([['Metal']])
  })

  it('opens author options and selects a value', async () => {
    const wrapper = createWrapper()

    await wrapper
      .findAll('.filter__button')[0]
      .trigger('click')

    await wrapper
      .find('.filter__option')
      .trigger('click')

    expect(
      wrapper.emitted('update:author'),
    ).toEqual([['']])
  })
})
