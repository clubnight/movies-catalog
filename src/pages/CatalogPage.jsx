import MovieFilters from '@/components/MovieFilters';
import MovieCatalog from '@/components/MovieCatalog';

const CatalogPage = (props) => {
    const {
        selectedGenres,
        setSelectedGenres,
        selectedYears,
        setSelectedYears,
        selectedType,
        setSelectedType,
        genres,
        setSearchQuery,
        sortedCatalogMovies,
        toggleFavorite,
        favoritesId,
        page,
        totalPages,
        nextPage,
        prevPage,
        goToPage
    } = props
    return (
        <>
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
                page={page}
                totalPages={totalPages}
                nextPage={nextPage}
                prevPage={prevPage}
                goToPage={goToPage}
                showPagination
            />
        </>
    )
}

export default CatalogPage