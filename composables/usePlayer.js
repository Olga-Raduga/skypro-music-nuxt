export const usePlayer = () => {
  const currentTrack = useState('player-current-track', () => null)

  function setTrack(track) {
    currentTrack.value = track
  }

  return { currentTrack, setTrack }
}