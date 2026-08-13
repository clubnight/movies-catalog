import { useState } from "react"
import { useParams } from "react-router-dom"
import { Heart, Play, Star } from "lucide-react"
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from 'swiper/modules';
import useMovieDetails from '@/hooks/useMovieDetails'
import SimilarCard from "@/components/SimilarCard"
import ActorCard from '@/components/ActorCard'
import Modal from "@/components/Modal"

import 'swiper/css';
import 'swiper/css/pagination';

const MoviePage = (props) => {
    const {
        onFavoriteToggle,
        favoritesId
    } = props

    const [isTrailerOpen, setIsTrailerOpen] = useState(false)

    const handleOpenTrailer = () => {
        setIsTrailerOpen(true)
    }

    const handleCloseTrailer = () => {
        setIsTrailerOpen(false)
    }

    const { id } = useParams()
    const isFavorite = favoritesId.includes(Number(id))

    const {
        movie,
        isLoadingDetails,
        detailsError
    } = useMovieDetails(id)

    if (isLoadingDetails) {
        return <div>Загрузка деталей фильма...</div>
    }

    if (detailsError) {
        return <div>Ошибка загрузки деталей фильма</div>
    }

    if (movie === null) {
        return <div>Фильм не найден</div>
    }

    return (
        <>
            <div
                className="movie__background"
                style={{
                    backgroundImage: movie.backdrop_path
                        ? `url(${movie.backdrop_path})`
                        : "none"
                }}
            >
            </div>
            <div className="movie container">
                <div className="movie__header">
                    <div className="movie__poster">
                        <img className="movie__image" src={movie.poster_path} alt={movie.title} />
                    </div>
                    <div className="movie__body">
                        <div className="movie__head">
                            <h1 className="movie__title">{movie.title} / {movie.original_title}</h1>
                            <p className="movie__tagline">{movie.tagline}</p>
                        </div>
                        <div className="movie__info">
                            <div className="movie__rating">
                                <div className="movie__rating-vote">
                                    <Star className='movie__star-icon star-icon' size={22} />
                                    {movie.vote_average !== null ? `${movie.vote_average} / 10` : '— / 10'}
                                </div>
                                <div className="movie__vote-count">
                                    {movie.vote_count ? `(${movie.vote_count} голосов)` : ''}
                                </div>
                            </div>
                            <div className="movie__details">
                                <ul className="movie__list">
                                    <li className="movie__item">
                                        <p className="movie__label">Год:</p>
                                        <p className="movie__value">{movie.release_date}</p>
                                    </li>
                                    <li className="movie__item">
                                        <p className="movie__label">Страна:</p>
                                        <p className="movie__value">{movie.production_countries}</p>
                                    </li>
                                    <li className="movie__item">
                                        <p className="movie__label">Жанр:</p>
                                        <p className="movie__value">{movie.genres}</p>
                                    </li>
                                    {movie.runtime && (
                                        <li className="movie__item">
                                            <p className="movie__label">Время:</p>
                                            <p className="movie__value">{movie.runtime}</p>
                                        </li>
                                    )}
                                </ul>
                            </div>
                        </div>
                        <div className="movie__description">{movie.overview}</div>
                        <div className="movie__actions">
                            {movie.videos && (
                                <button
                                    className="movie__button"
                                    onClick={handleOpenTrailer}
                                >
                                    <Play
                                        className='movie__icon'
                                        size={20}
                                    />
                                    Смотреть трейлер
                                </button>
                            )}
                            <button
                                className={`movie__button ${isFavorite ? 'movie__button--active' : ''}`}
                                onClick={() => onFavoriteToggle(Number(id), {
                                    id: Number(id),
                                    title: movie.title,
                                    year: movie.release_date,
                                    rating: movie.vote_average,
                                    description: movie.overview,
                                    image: movie.poster_path,
                                    backdrop: movie.backdrop_path
                                })}
                            >
                                <Heart
                                    className={`movie__icon ${isFavorite ? 'movie__icon--active' : ''}`}
                                    size={20}
                                />
                                {isFavorite ? 'В избранном' : 'Добавить в избранное'}
                            </button>
                        </div>
                    </div>
                </div>
                <div className="movie__additional">
                    <div className="movie__additional-wrapper">
                        <Modal
                            isModalOpen={isTrailerOpen}
                            closeModal={handleCloseTrailer}
                        >
                            {isTrailerOpen && movie.videos && (
                                <div className="movie__trailer">

                                    <iframe
                                        src={`https://www.youtube.com/embed/${movie.videos}`}
                                        title={`Трейлер к фильму ${movie.title}`}
                                        allowFullScreen
                                    />
                                </div>)
                            }
                        </Modal>
                    </div>
                    <div className="movie__cast">
                        <h2 className="movie__subtitle">В главных ролях</h2>
                        <div className="movie__actors-wrapper">
                            <Swiper
                                modules={[Pagination]}
                                spaceBetween={16}
                                slidesPerView={'auto'}
                                pagination={{
                                    clickable: true,
                                    el: '.movie__actors-pagination'
                                }}
                                className="movie__actors"
                            >
                                {movie.actors?.map(actor => (
                                    <SwiperSlide
                                        className="movie__actors-slide"
                                        key={actor.id}
                                    >
                                        <ActorCard actor={actor} />
                                    </SwiperSlide>
                                ))}
                            </Swiper>
                            <div className="movie__actors-pagination"></div>
                        </div>
                    </div>
                    <div className="movie__recommendations-wrapper">
                        <h2 className="movie__subtitle">Похожие фильмы</h2>
                        {movie.similar && movie.similar.length > 0 && (
                            <div className="movie__recommendations">
                                <div className="movie__recommendations-grid">
                                    <Swiper
                                        modules={[Pagination]}
                                        spaceBetween={16}
                                        slidesPerView={'auto'}
                                        pagination={{
                                            clickable: true,
                                            el: '.movie__recommendations-pagination'
                                        }}
                                        className="movie__recommendations-swiper"
                                    >
                                        {movie.similar.map((item) => (
                                            <SwiperSlide
                                                className="movie__recommendations-slide"
                                                key={item.id}
                                            >
                                                <SimilarCard
                                                    id={item.id}
                                                    title={item.title}
                                                    year={item.year}
                                                    rating={item.rating}
                                                    image={item.image}
                                                />
                                            </SwiperSlide>
                                        ))}
                                    </Swiper>
                                    <div className="movie__recommendations-pagination"></div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>

    )
}

export default MoviePage