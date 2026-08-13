import TrendingMovies from '@/components/TrendingMovies';
import MovieFilters from '@/components/MovieFilters';
import MovieCatalog from '@/components/MovieCatalog';

const HomePage = (props) => {
    const {
        toggleFavorite,
        favoritesId,
        latestMovies,
        selectedGenres,
        setSelectedGenres,
        selectedYears,
        setSelectedYears,
        selectedType,
        setSelectedType,
        genres,
        setSearchQuery,
        sortedCatalogMovies
    } = props
    
    return (
        <>
            <TrendingMovies
                onFavoriteToggle={toggleFavorite}
                favoritesId={favoritesId}
                movies={latestMovies}
            />
            <MovieFilters
                selectedGenres={selectedGenres}
                setSelectedGenres={setSelectedGenres}
                selectedYears={selectedYears}
                setSelectedYears={setSelectedYears}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                genres={genres}
                setSearchQuery={setSearchQuery}
            />
            <MovieCatalog
                movies={sortedCatalogMovies}
                onFavoriteToggle={toggleFavorite}
                favoritesId={favoritesId}
                showPagination={false}
            />
        </>
    )
}

export default HomePage