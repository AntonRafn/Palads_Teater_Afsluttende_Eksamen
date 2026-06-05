const afkodHtml = (tekst: any) => {
  if (!tekst || typeof tekst !== 'string') return tekst
  return tekst
    .replace(/&#(\d+);/g, (_, kode) => String.fromCharCode(Number(kode)))
    .replace(/&amp;/g, '&')
}
export async function hentAlleFilm() {
  const config = useRuntimeConfig()
  const url = `http://api.poweredbyintegra.dk/api/api_film.asp?bio=frederikshavnny&apikey=${config.public.apiKey}`

  const response = await fetch(url, {
    signal: AbortSignal.timeout(120000)
  })

  const buffer = await response.arrayBuffer()
  const xmlTekst = new TextDecoder('iso-8859-1').decode(buffer)

  const { XMLParser } = await import('fast-xml-parser')
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: '@_', htmlEntities: true })
  const resultat = parser.parse(xmlTekst)

  const film = resultat?.Result?.filmprogram?.film ?? []
  const filmArray = Array.isArray(film) ? film : [film]

  return filmArray.map((f: any) => {
    const råForestillinger = Array.isArray(f.forestillinger?.forestilling)
      ? f.forestillinger.forestilling
      : f.forestillinger?.forestilling
        ? [f.forestillinger.forestilling]
        : []

    const forestillinger = råForestillinger.map((fo: any) => ({
      id: fo.forestillingid,
      tidspunkt: fo.tidspunkt ?? null,
      sluttidspunkt: fo.sluttidspunkt ?? null,
      sal: afkodHtml(fo.SalNavn ?? fo.sal?.['#text'] ?? fo.sal ?? null),
      salId: fo.SalID ?? null,
      lydsystem: afkodHtml(fo.SalLydsystem ?? null),
      deeplink: fo.forestilling_deeplink ?? null,
      pris: fo.pris ?? null,
      ledigePladser: fo.ledigepladser ?? null,
      kategori: typeof fo.forestillingkategori === 'object' 
  ? String(fo.forestillingkategori?.['#text'] ?? '').trim() || null
  : String(fo.forestillingkategori ?? '').trim() || null,
      specialTitel: fo.specialtexttitel ?? null,
      specialInfo: fo.specialtextinfo ?? null,
      kanSaelges: fo.KanSaelges === 1 || fo.KanSaelges === '1',
    }))

    // Saml unikke genrer
    const genreRå = f.genrer?.genre
    const genrer: string[] = genreRå
      ? (Array.isArray(genreRå)
          ? genreRå.map((g: any) => g?.['#text'] ?? g).filter(Boolean)
          : [genreRå?.['#text'] ?? genreRå].filter(Boolean))
      : []

    return {
      id: f.filmid,
      titel: f.titel,
      plakat: f.plakathd ?? f.plakatlarge ?? f.plakat,
      premiere: f.premiere,
      spilletid: f.spilletid,
      censur: f.censur,
      omtale: afkodHtml(f.omtale),
      trailer: f.trailermp4xlarge ?? f.trailermp4 ?? null,
      youtube: f.youtube ?? null,
      imdb: f.imdb ?? null,
      genrer,
      // Behold den simple genre-streng for bagudkompatibilitet
      genre: genrer[0] ?? null,
      instruktion: f.instruktion ?? null,
      banner: f.SourceBannerUrl ?? null,
      forestillinger,
    }
  })
}