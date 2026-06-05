import { hentAlleFilm } from '../utils/filmApi'
export default defineCachedEventHandler(async () => {
  try {
    const film = await hentAlleFilm()
    return { success: true, film }
  } catch (e) {
    return { success: false, fejl: String(e) }
  }
}, {
  maxAge: 60 * 60,
  swr: true,
  name: 'film'
})