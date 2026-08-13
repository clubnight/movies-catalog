import { Star, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

const CatalogCard = (props) => {
    const {
        id,
        title,
        year,
        rating,
        description,
        image,
        isFavorite,
        onFavoriteToggle,
    } = props

    return (
        <article className="catalog__card catalog-card">
            <img className="catalog-card__image" src={image} alt={title} loading="lazy" />
            <div className="catalog-card__inner">
                <h3 className="catalog-card__title">{title}</h3>
                <div className="catalog-card__rating rating">
                    <Star className='star-icon' size={16} />
                    <p className='rating__value-catalog-card'>{rating}/10</p>
                    <p className='rating__year-catalog-card'>{year}</p>
                </div>
            </div>
            <div className="catalog-card__overlay">
                <p className="catalog-card__description">
                    {description}
                </p>
                <Link to={`/movie/${id}`} className="catalog-card__details-button">
                    Подробнее
                </Link>
            </div>
            <button
                className='catalog-card__favorite-button favorite-button'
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
                        image
                    })
                }}
            >
                <Heart
                    className={`favorite-icon ${isFavorite ? 'favorite-icon--active' : ''}`}
                    size={20}
                />
            </button>
        </article>
    )
}

export default CatalogCard