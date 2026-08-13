import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import MovieCard from '@/components/MovieCard';

import 'swiper/css';
import 'swiper/css/pagination';

const TrendingMovies = (props) => {
    const {
        onFavoriteToggle,
        favoritesId,
        movies
    } = props

    return (
        <section className="trending">
            <h2 className="trending__title">Новинки кино</h2>
            <Swiper
                modules={[Pagination, Autoplay]}
                spaceBetween={20}
                breakpoints={{
                    320: {
                        slidesPerView: 1,
                        spaceBetween: 16
                    },
                    768: {
                        slidesPerView: 2,
                        spaceBetween: 20
                    },
                    1280: {
                        slidesPerView: 3,
                        spaceBetween: 24
                    }
                }}

                autoplay={{
                    delay: 3000,
                    disableOnInteraction: false,
                    pauseOnMouseEnter: true,
                }}
                pagination={{
                    clickable: true,
                    el: '.trending__pagination'
                }}
                className="trending__inner"

            >
                {movies && movies.map(movie => (
                    <SwiperSlide
                        key={movie.id}
                    >
                        <MovieCard
                            {...movie}
                            isFavorite={favoritesId.includes(movie.id)}
                            onFavoriteToggle={onFavoriteToggle}
                        />
                    </SwiperSlide>
                ))}
                <div className="trending__pagination"></div>
            </Swiper>
        </section>
    )
}

export default TrendingMovies