import { Menu, X } from 'lucide-react';

const BurgerButton = ({ isOpen, onClick }) => {
    return (
        <button
            className='header__burger-button'
            type='button'
            aria-label={isOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={isOpen}
            onClick={onClick}
        >
            {isOpen
                ? <X />
                : <Menu />
            }
        </button>
    )
}

export default BurgerButton