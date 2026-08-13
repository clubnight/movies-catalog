import { useState, useEffect } from 'react'
import { getMovieDetails } from '@/services/moviesApi'

const useMovieDetails = (movieId) => {
    const [movie, setMovie] = useState(null)
    const [isLoadingDetails, setIsLoadingDetails] = useState(false)
    const [detailsError, setDetailsError] = useState(null)

    const loadDetails = async (signal) => {
        setIsLoadingDetails(true)
        setDetailsError(null)

        try {
            const movieData = await getMovieDetails(movieId, signal)

            setMovie(movieData)
        } catch (error) {
            if (error.name !== 'AbortError') {
                setDetailsError(error.message)
            }
        } finally {
            if (!signal.aborted) {
                setIsLoadingDetails(false)
            }
        }
    }

    useEffect(() => {
        const controller = new AbortController()

        loadDetails(controller.signal)

        return () => controller.abort()
    }, [movieId])

    return {
        movie,
        isLoadingDetails,
        detailsError
    }
}

export default useMovieDetails