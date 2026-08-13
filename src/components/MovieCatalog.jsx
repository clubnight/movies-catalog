import CatalogCard from '@/components/CatalogCard';
import Pagination from '@/components/Pagination';

const MovieCatalog = (props) => {
    const {
        movies,
        onFavoriteToggle,
        favoritesId,
        page,
        totalPages,
        nextPage,
        prevPage,
        goToPage,
        showPagination
    } = props

    return (
        <section className="catalog">
            {movies.length > 0 ? (
                <>
                    <div className='catalog__grid'>
                        {movies.map(movie => (
                            <CatalogCard
                                key={movie.id}
                                {...movie}
                                onFavoriteToggle={onFavoriteToggle}
                                isFavorite={favoritesId.includes(movie.id)}
                            />
                        ))}
                    </div>
                    {showPagination && (
                        <Pagination
                            page={page}
                            totalPages={totalPages}
                            nextPage={nextPage}
                            prevPage={prevPage}
                            goToPage={goToPage}
                        />
                    )}
                </>
            ) : (
                <p className="catalog__empty">По вашему запросу ничего не найдено</p>
            )}

        </section>
    )
}

export default MovieCatalog