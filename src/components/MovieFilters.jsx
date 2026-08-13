const MovieFilters = (props) => {
    const {
        selectedGenres,
        setSelectedGenres,
        selectedYears,
        setSelectedYears,
        selectedType,
        setSelectedType,
        genres,
        setSearchQuery
    } = props

    const currentYear = new Date().getFullYear()
    const yearsList = []

    for (let year = currentYear; year >= currentYear - 12; year--) {
        yearsList.push(year)
    }

    return (
        <section className="filter">
            <h2 className='filter__title'>Каталог фильмов</h2>
            <div className='filter__inner'>
                <span className='filter__label-text'>Сортировать по:</span>
                <select
                    className={`filter__select ${!selectedGenres ? 'filter__select--placeholder' : ''}`}
                    name="genres" id="genres-select"
                    aria-label="Выберите жанр"
                    value={selectedGenres}
                    onChange={event => {
                        event.target.blur()
                        setSelectedGenres(event.target.value)
                        setSearchQuery('')
                    }}
                >
                    <option value="">Жанр</option>
                    {genres.map(genre => (
                        <option
                            key={genre.id}
                            value={genre.id}>
                            {genre.name}
                        </option>
                    ))}
                </select>
                <select
                    className={`filter__select ${!selectedYears ? 'filter__select--placeholder' : ''}`}
                    name="year" id="year-select"
                    aria-label="Выберите год"
                    value={selectedYears}
                    onChange={event => {
                        event.target.blur()
                        setSelectedYears(event.target.value)
                        setSearchQuery('')
                    }}
                >
                    <option value="">Год</option>
                    {yearsList.map(year => (
                        <option
                            key={year}
                            value={year}>
                            {year}
                        </option>
                    ))}
                </select>
                <select
                    className={`filter__select ${!selectedType ? 'filter__select--placeholder' : ''}`}
                    name="sort" id="sort-select"
                    aria-label="Сортировка"
                    value={selectedType}
                    onChange={event => {
                        event.target.blur()
                        setSelectedType(event.target.value)
                    }}
                >
                    <option value="">Сортировка</option>
                    <option value="popular">Сначала популярные</option>
                    <option value="new">Сначала новые</option>
                </select>
            </div>
        </section>
    )
}

export default MovieFilters