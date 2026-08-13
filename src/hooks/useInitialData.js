import { useState, useEffect } from 'react';
import { getLatestMovies, getGenres } from '@/services/moviesApi';

const useInitialData = () => {
    const [latestMovies, setLatestMovies] = useState([])
    const [initialError, setInitialError] = useState(null)
    const [genres, setGenres] = useState([])

    const loadInitialData = async () => {
        try {
            const [movies, genresData] = await Promise.all([
                getLatestMovies(),
                getGenres()
            ])

            setLatestMovies(movies)
            setGenres(genresData)
        } catch (error) {
            setInitialError(error.message)
        }
    }

    useEffect(() => {
        loadInitialData()
    }, [])

    return {
        latestMovies,
        initialError,
        genres
    }
}

export default useInitialData