import { User } from 'lucide-react'
import { memo } from 'react';

const ActorCard = ({ actor }) => {
    const {
        name,
        profile_path,
        character
    } = actor

    return (
        <article className="actor-card">
            {profile_path
                ? <img className="actor-card__image" src={profile_path} alt={name} loading="lazy" />
                : <div className='actor-card__avatar-placeholder'><User className='actor-card__icon' size={40} /></div>
            }

            <div className="actor-card__info">
                <p className="actor-card__name">{name}</p>
                <p className="actor-card__character">{character}</p>
            </div>
        </article>
    )
}

export default memo(ActorCard)