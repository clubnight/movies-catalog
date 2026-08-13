import useLocalStorage from '@/hooks/useLocalStorage'

const useFavorites = (username) => {

    const [favorites, setFavorites] = useLocalStorage('movies-favorites', [])

    const toggleFavorite = (movieId, movie) => {
        const isFavorite = favorites.some(item => item.id === movieId)

        if (!username && !isFavorite) {
            alert('Для добавления в избранное необходимо авторизоваться')
            return
        }

        setFavorites(prevFavorites => {
            return prevFavorites.some(item => item.id === movieId)
                ? prevFavorites.filter(item => item.id !== movieId)
                : [...prevFavorites, movie]
        })
    }

    const favoriteMovies = favorites

    return {
        toggleFavorite,
        favoritesId: favorites.map(movie => movie.id),
        favoriteMovies
    }
}

export default useFavorites