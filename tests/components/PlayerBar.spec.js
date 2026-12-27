import { mount } from '@vue/test-utils'
import PlayerBar from '~/components/PlayerBar.vue'

const {
  playerMock,
  audioPlayerMock,
} = vi.hoisted(() => ({
  playerMock: {
    currentTrack: {
      name: 'Test track',
      author: 'Test author',
      track_file: '/test.mp3',
    },
    currentTime: 0,
    duration: 100,
    volume: 0.5,
    isPlaying: false,
    isLoop: false,
    isShuffle: false,
    canGoPrevious: false,
    canGoNext: true,
    previousTrack: vi.fn(),
    nextTrack: vi.fn(),
    toggleLoop: vi.fn(),
    toggleShuffle: vi.fn(),
    setCurrentTrack: vi.fn(),
  },

  audioPlayerMock: {
    audioElement: { value: null },
    progressPercent: 0,
    togglePlay: vi.fn(),
    setVolume: vi.fn(),
    seekToTime: vi.fn(),
    onPlay: vi.fn(),
    onPause: vi.fn(),
    onEnded: vi.fn(),
    onLoadedMetadata: vi.fn(),
    onTimeUpdate: vi.fn(),
  },
}))

vi.mock('~/stores/player', () => ({
  usePlayerStore: () => playerMock,
}))

vi.mock('~/composables/useAudioPlayer', () => ({
  useAudioPlayer: () => audioPlayerMock,
}))

vi.mock('~/components/FavoriteButton.vue', () => ({
  default: {
    template: '<button data-test="favorite"></button>',
  },
}))



describe('PlayerBar', () => {
  it('disables previous button on the first track', () => {
    const wrapper = mount(PlayerBar, {
      props: {
        track: playerMock.currentTrack,
      },
    })

    expect(
      wrapper.find('.player__btn-prev').attributes('disabled'),
    ).toBeDefined()
  })

  it('switches to the next track', async () => {
    const wrapper = mount(PlayerBar, {
      props: {
        track: playerMock.currentTrack,
      },
    })

    await wrapper
      .find('.player__btn-next')
      .trigger('click')

    expect(
      playerMock.nextTrack,
    ).toHaveBeenCalled()
  })

  it('calls loop and shuffle actions', async () => {
    const wrapper = mount(PlayerBar, {
      props: {
        track: playerMock.currentTrack,
      },
    })

    await wrapper
      .find('.player__btn-repeat')
      .trigger('click')

    await wrapper
      .find('.player__btn-shuffle')
      .trigger('click')

    expect(
      playerMock.toggleLoop,
    ).toHaveBeenCalled()

    expect(
      playerMock.toggleShuffle,
    ).toHaveBeenCalled()
  })
})
