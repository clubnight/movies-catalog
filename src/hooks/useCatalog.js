import { useState, useEffect, useMemo } from "react"
import { getCatalogMovies } from '@/services/moviesApi'

const useCatalog = (searchQuery, selectedGenres, selectedYears, selectedType) => {
    const [catalogError, setCatalogError] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [catalogMovies, setCatalogMovies] = useState([])
    const [page, setPage] = useState(1)
    const [totalPages, setTotalPages] = useState(1)

    useEffect(() => {
        setPage(1)
    }, [searchQuery, selectedGenres, selectedYears])

    useEffect(() => {
        const controller = new AbortController()

        const loadCatalog = async (signal) => {
            setIsLoading(true)
            setCatalogError(null)

            try {
                const { movies, totalPages: newTotalPages } = await getCatalogMovies({
                    searchQuery,
                    selectedGenres,
                    selectedYears,
                    page,
                    signal
                })

                setCatalogMovies(movies)

                const calculatedPages = newTotalPages ? Math.min(newTotalPages, 500) : 1
                setTotalPages(calculatedPages)

            } catch (error) {
                if (error.name !== 'AbortError') {
                    setCatalogError(error.message)
                }
            } finally {
                if (!signal.aborted) {
                    setIsLoading(false)
                }
            }
        }

        loadCatalog(controller.signal)

        return () => controller.abort()
    }, [searchQuery, selectedGenres, selectedYears, page])

    const sortedCatalogMovies = useMemo(() => {
        return [...catalogMovies].sort((a, b) => {
            if (selectedType === 'new') {
                return (b.year || 0) - (a.year || 0)
            }
            if (selectedType === 'popular') {
                return (b.rating || 0) - (a.rating || 0)
            }
            return 0
        })
    }, [catalogMovies, selectedType])

    const nextPage = () => {
        if (page < totalPages) {
            setPage(prev => prev + 1)
        }
    }

    const prevPage = () => {
        if (page > 1) {
            setPage(prev => prev - 1)
        }
    }

    const goToPage = pageNum => {
        if (pageNum >= 1 && pageNum <= totalPages)
            setPage(pageNum)
    }

    return {
        sortedCatalogMovies,
        isLoading,
        catalogError,
        catalogMovies,
        page,
        totalPages,
        nextPage,
        prevPage,
        goToPage
    }
}

export default useCatalog