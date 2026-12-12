import { storeToRefs } from 'pinia'
import { usePlayerStore } from '~/stores/player'

export const usePlayer = () => {
  const player = usePlayerStore()
  const { currentTrack, playlist } = storeToRefs(player)

  function setTrack(track, options = {}) {
    player.setCurrentTrack(track, options)
  }

  function setPlaylist(tracks) {
    player.setPlaylist(tracks)
  }

  return { 
    currentTrack,
    playlist, 
    setTrack,
    setPlaylist,
  }
}