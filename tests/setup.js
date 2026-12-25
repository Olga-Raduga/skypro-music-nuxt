import { config } from '@vue/test-utils'
import { defineComponent, h } from 'vue'

const NuxtImgStub = defineComponent({
  inheritAttrs: false,

  setup(_, { attrs }) {
    return () => h('img', attrs)
  },
})

config.global.stubs = {
  NuxtImg: NuxtImgStub,
}
