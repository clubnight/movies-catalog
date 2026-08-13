import Header from '@/components/Header';
import HomePage from '@/pages/HomePage';
import CatalogPage from '@/pages/CatalogPage';
import MoviePage from '@/pages/MoviePage';
import MovieCatalog from '@/components/MovieCatalog';
import ScrollToTop from '@/components/ScrollToTop';
import Footer from '@/components/Footer';
import useFavorites from '@/hooks/useFavorites';
import useCatalog from '@/hooks/useCatalog';
import useInitialData from '@/hooks/useInitialData';
import useFilters from '@/hooks/useFilters';
import useLocalStorage from '@/hooks/useLocalStorage';
import { Route, Routes } from 'react-router-dom'

import './styles/main.scss';

const App = () => {
  const [username, setUsername] = useLocalStorage('movies-user', '')

  const {
    latestMovies,
    initialError,
    genres
  } = useInitialData()

  const {
    searchQuery,
    setSearchQuery,
    selectedGenres,
    setSelectedGenres,
    selectedYears,
    setSelectedYears,
    selectedType,
    setSelectedType,
    handleSearch
  } = useFilters()

  const {
    sortedCatalogMovies,
    isLoading,
    catalogError,
    catalogMovies,
    page,
    totalPages,
    nextPage,
    prevPage,
    goToPage
  } = useCatalog(searchQuery, selectedGenres, selectedYears, selectedType)

  const {
    toggleFavorite,
    favoritesId,
    favoriteMovies
  } = useFavorites(catalogMovies, latestMovies, username)

  const handleLogin = name => {
    setUsername(name)
  }

  const handleLogout = () => {
    setUsername('')
  }

  return (
    <div className="app-wrapper">
      <Header
        searchQuery={searchQuery}
        setSearchQuery={handleSearch}
        username={username}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
      />
      <main className="content container">
        <ScrollToTop />
        
        {catalogError && (
          <div className="error-message">
            {catalogError}
          </div>
        )}
        {initialError && (
          <div className="error-message">
            {initialError}
          </div>
        )}
        {isLoading && <p>Загрузка...</p>}
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                toggleFavorite={toggleFavorite}
                favoritesId={favoritesId}
                latestMovies={latestMovies}
                selectedGenres={selectedGenres}
                setSelectedGenres={setSelectedGenres}
                selectedYears={selectedYears}
                setSelectedYears={setSelectedYears}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                genres={genres}
                setSearchQuery={setSearchQuery}
                sortedCatalogMovies={sortedCatalogMovies}
              />
            }
          />

          <Route
            path="/catalog"
            element={
              <CatalogPage
                selectedGenres={selectedGenres}
                setSelectedGenres={setSelectedGenres}
                selectedYears={selectedYears}
                setSelectedYears={setSelectedYears}
                selectedType={selectedType}
                setSelectedType={setSelectedType}
                genres={genres}
                setSearchQuery={setSearchQuery}
                sortedCatalogMovies={sortedCatalogMovies}
                toggleFavorite={toggleFavorite}
                favoritesId={favoritesId}
                page={page}
                totalPages={totalPages}
                nextPage={nextPage}
                prevPage={prevPage}
                goToPage={goToPage}
              />
            }
          />

          <Route
            path="/favorites"
            element={
              <MovieCatalog
                movies={favoriteMovies}
                onFavoriteToggle={toggleFavorite}
                favoritesId={favoritesId}
              />
            }
          />

          <Route
            path="/movie/:id"
            element={<MoviePage
              onFavoriteToggle={toggleFavorite}
              favoritesId={favoritesId}
            />}
          />

          <Route
            path="*"
            element={
              <div className="not-found-page">
                <h2>Страница не найдена</h2>
                <p>К сожалению, такой страницы не существует.</p>
              </div>
            }
          />
        </Routes>
      </main>
      <Footer
      />
    </div>
  )
}

export default App