import { hentAlleFilm } from '../../utils/filmApi'

export default defineCachedEventHandler(async (event) => {
  const id = getRouterParam(event, 'id')
  const alleFilm = await hentAlleFilm()
  const film = alleFilm.find((f) => String(f.id) === String(id))

  if (!film) {
    throw createError({ statusCode: 404, message: 'Film ikke fundet' })
  }

  return film
}, {
  maxAge: 60 * 60,
  swr: true,
  getKey: (event) => `film-${getRouterParam(event, 'id')}`
})