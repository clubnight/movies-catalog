import { useState } from "react"

const useFilters = () => {
    const [searchQuery, setSearchQuery] = useState('')
    const [selectedGenres, setSelectedGenres] = useState('')
    const [selectedYears, setSelectedYears] = useState('')
    const [selectedType, setSelectedType] = useState('')

    const handleSearch = value => {
        setSearchQuery(value)
        setSelectedGenres('')
        setSelectedYears('')
    }

    return {
        searchQuery,
        setSearchQuery,
        selectedGenres,
        setSelectedGenres,
        selectedYears,
        setSelectedYears,
        selectedType,
        setSelectedType,
        handleSearch
    }
}

export default useFilters