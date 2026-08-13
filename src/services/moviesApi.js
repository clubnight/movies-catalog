const API_HEADERS = Object.freeze({
  accept: 'application/json',
  Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`
})

const transformMovies = (results = []) => {
  return Array.isArray(results) ? results.map(({
    id,
    title,
    release_date,
    vote_average,
    overview,
    genre_ids,
    poster_path,
    backdrop_path
  }) => ({

    id,
    title,
    year: release_date
      ? Number(release_date.slice(0, 4))
      : null,
    rating: vote_average != null
      ? vote_average.toFixed(1)
      : null,
    description:
      overview ||
      'Описание на русском языке отсутствует.',
    genres: genre_ids,
    image: poster_path
      ? `https://image.tmdb.org/t/p/w500${poster_path}`
      : null,
    backdrop: backdrop_path ? `https://image.tmdb.org/t/p/w780${backdrop_path}` : null
  }))
    : []
}

const transformMovieDetails = (movie) => {
  const TMDB_IMAGE_BASE = 'https://image.tmdb.org/t/p'

  const {
    title,
    original_title,
    tagline,
    runtime,
    overview,
    release_date,
    vote_average,
    vote_count,
    poster_path,
    backdrop_path,
    genres = [],
    production_countries = []
  } = movie

  const cast = movie.credits?.cast || []
  const videoResults = movie.videos?.results || []
  const similarResults = movie.similar?.results || []
  const trailer = videoResults.find(video => video.site === 'YouTube' && video.type === 'Trailer')

  return {
    title,
    original_title,
    tagline,
    runtime: runtime ? `${runtime} мин.` : null,
    overview,
    release_date: release_date
      ? Number(release_date.slice(0, 4))
      : null,
    vote_average: vote_average != null
      ? vote_average.toFixed(1)
      : null,
    vote_count: vote_count != null
      ? vote_count.toLocaleString('ru-RU')
      : null,
    poster_path: poster_path ? `${TMDB_IMAGE_BASE}/w500${poster_path}` : null,
    backdrop_path: backdrop_path ? `${TMDB_IMAGE_BASE}/original${backdrop_path}` : null,
    genres: genres.map(genre => genre.name).join(', '),
    production_countries: (() => {
      try {
        const regionNames = new Intl.DisplayNames(['ru'], { type: 'region' });
        return production_countries
          .map(country => regionNames.of(country.iso_3166_1) || country.name)
          .join(', ');
      } catch {
        return production_countries.map(country => country.name).join(', ');
      }
    })(),
    actors: cast.slice(0, 10).map(({ id, name, character, profile_path }) => ({
      id,
      name,
      character,
      profile_path: profile_path
        ? `${TMDB_IMAGE_BASE}/w185${profile_path}`
        : null
    })),
    videos: trailer ? trailer.key : null,
    similar: transformMovies(similarResults).slice(0, 10)
  }
}

export const getLatestMovies = async () => {
  const response = await fetch('https://api.themoviedb.org/3/movie/now_playing?language=ru-RU&page=1', {
    method: 'GET',
    headers: API_HEADERS
  })

  if (!response.ok) {
    throw new Error('Ошибка загрузки новинок')
  }

  const data = await response.json()

  return transformMovies(data.results).slice(0, 5)
}

export const getCatalogMovies = async (props) => {
  const {
    searchQuery = '',
    selectedGenres,
    selectedYears,
    page = 1,
    signal
  } = props

  let url = `https://api.themoviedb.org/3/movie/popular?language=ru-RU&page=${page}`

  if (searchQuery?.trim()) {
    url = `https://api.themoviedb.org/3/search/movie?language=ru-RU&query=${encodeURIComponent(searchQuery.trim())}&page=${page}`

  } else if (selectedGenres || selectedYears) {

    url = `https://api.themoviedb.org/3/discover/movie?language=ru-RU&page=${page}`

    if (selectedGenres) {
      url += `&with_genres=${selectedGenres}`
    }
    if (selectedYears) {
      url += `&primary_release_year=${selectedYears}`
    }
  }

  const response = await fetch(url, {
    method: 'GET',
    headers: API_HEADERS,
    signal
  })

  if (!response.ok) {
    throw new Error('Ошибка сервера при загрузке каталога')
  }

  const data = await response.json()

  return { movies: transformMovies(data.results), totalPages: data.total_pages }
}

export const getGenres = async () => {
  const response = await fetch('https://api.themoviedb.org/3/genre/movie/list?language=ru-RU', {
    method: 'GET',
    headers: API_HEADERS
  })

  if (!response.ok) {
    throw new Error('Ошибка загрузки жанров')
  }

  const data = await response.json()

  return data.genres
}

export const getMovieDetails = async (movieId, signal) => {
  const response = await fetch(`https://api.themoviedb.org/3/movie/${movieId}?language=ru-RU&append_to_response=credits,videos,similar`, {
    method: 'GET',
    headers: API_HEADERS,
    signal
  })

  if (!response.ok) {
    throw new Error('Ошибка получения деталей фильма')
  }

  const data = await response.json()

  return transformMovieDetails(data)
}