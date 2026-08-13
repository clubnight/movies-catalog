import { Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const MovieCard = (props) => {
    const {
        id,
        title,
        year,
        rating,
        description,
        image,
        isFavorite,
        onFavoriteToggle,
        backdrop
    } = props

    return (
        <article className="card">
            <Link to={`/movie/${id}`} className="card__image-link">
                <picture>
                    {backdrop && (
                        <source media="(max-width: 768px)" srcSet={backdrop} />
                    )}
                    <img className="card__image" src={image} alt={title} loading="lazy" />
                </picture>
            </Link>
            <div className="card__inner">
                <h3 className="card__title">
                    <Link to={`/movie/${id}`} className="card__link">
                        {title}
                    </Link>
                </h3>
                <div className="card__rating rating">
                    <Star className='star-icon' size={16} />
                    <p className='rating__value-card'>{rating}/10</p>
                    <p className='rating__year-card'>{year}</p>
                </div>
                <div className="card__description">
                    <p>{description}</p>
                </div>
                <button
                    className='card__favorite-button favorite-button'
                    type='button'
                    aria-label={
                        isFavorite
                            ? 'Удалить из избранного'
                            : 'Добавить в избранное'
                    }
                    onClick={event => {
                        event.stopPropagation()
                        onFavoriteToggle(id, {
                            id,
                            title,
                            year,
                            rating,
                            description,
                            image,
                            backdrop
                        })
                    }}
                >
                    <Heart
                        className={`favorite-icon ${isFavorite ? 'favorite-icon--active' : ''}`}
                        size={20}
                    />
                </button>
            </div>
        </article>
    )
}

export default MovieCard