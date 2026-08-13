import { useEffect, useRef, useState } from 'react';
import { Search, X } from 'lucide-react';

const SEARCH_DELAY = 400

const SearchForm = (props) => {
    const {
        searchQuery,
        setSearchQuery
    } = props

    const [localValue, setLocalValue] = useState(searchQuery)

    const inputRef = useRef(null)

    const handleClear = () => {
        setLocalValue('')

        if (inputRef.current) {
            inputRef.current.focus()
        }
    }

    useEffect(() => {
        setLocalValue(searchQuery)
    }, [searchQuery])

    useEffect(() => {
        if (localValue.trim() === searchQuery) return

        const timer = setTimeout(() => {
            setSearchQuery(localValue.trim())
        }, SEARCH_DELAY)

        return () => clearTimeout(timer)
    }, [localValue, searchQuery, setSearchQuery])

    return (
        <form
            className="header__form"
            onSubmit={event => event.preventDefault()}
        >
            <label className="header__label visually-hidden" htmlFor="search">Поиск фильмов</label>
            <div className="header__search-wrapper">
                <input
                    ref={inputRef}
                    className="header__input"
                    id="search"
                    type="search"
                    placeholder="Поиск фильмов"
                    value={localValue}
                    onChange={event => setLocalValue(event.target.value)}
                />
                {localValue.length > 0 &&
                    <button
                        className='header__close-button'
                        type='button'
                        aria-label='Очистить'
                        onClick={handleClear}
                    >
                        <X className='header__close-icon' size={16}>
                        </X>
                    </button>}
                <button
                    className='header__search-button'
                    type='button'
                    aria-label="Найти"
                    onClick={() => setSearchQuery(localValue.trim())}
                >
                    <Search className='header__search-icon' size={16} />
                </button>
            </div>
        </form>
    )
}

export default SearchForm