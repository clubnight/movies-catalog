import { Link } from 'react-router-dom';
import { Star } from 'lucide-react';
import { memo } from 'react';

const SimilarCard = ({
    id,
    title,
    year,
    rating,
    image
}) => {

    return (
        <article className="similar-card">
            <Link
                to={`/movie/${id}`}
                className="similar-card__image-link"
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
                {image ? (
                    <div className='similar-card__image-wrapper'>
                        <img className="similar-card__image" src={image} alt={title} loading="lazy" />
                        <div className='similar-card__badge'>
                            <Star className='similar-card__icon star-icon' size={12} />
                            <span className="similar-card__rating">{rating || '—'}</span>
                        </div>
                    </div>
                ) : (
                    <div className="similar-card__image-placeholder">
                        <span>Нет постера</span>
                    </div>
                )}
                <div className='similar-card__info'>
                    <h3 className='similar-card__title'>{title}</h3>
                    <span className="similar-card__year">{year || '—'}</span>
                </div>

            </Link>

        </article>
    )
}

export default memo(SimilarCard)