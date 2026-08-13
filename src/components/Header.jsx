import { useState, useEffect } from 'react';
import { LogIn, LogOut } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import AuthForm from '@/components/AuthForm';
import AuthModal from '@/components/AuthModal';
import SearchForm from '@/components/SearchForm';
import BurgerButton from '@/components/BurgerButton';

const Header = (props = {}) => {
    const {
        searchQuery,
        setSearchQuery,
        username,
        handleLogin,
        handleLogout
    } = props

    const [isAuthOpen, setIsAuthOpen] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 768) {
                setIsMenuOpen(false);
            }
        };

        window.addEventListener('resize', handleResize);

        document.body.style.overflow = isMenuOpen ? 'hidden' : '';

        return () => {
            window.removeEventListener('resize', handleResize);
            document.body.style.overflow = '';
        };
    }, [isMenuOpen]);

    const handleLoginAndClose = (name) => {
        handleLogin(name);
        setIsAuthOpen(false);
    };

    const toggleMenu = () => {
        setIsMenuOpen(prev => !prev);
    };

    return (
        <header className="header">
            <div className='header__wrapper container'>
                <NavLink className="header__brand" to='/'>
                    <div className="header__logo">
                        <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clapperboard-icon lucide-clapperboard"><path d="m12.296 3.464 3.02 3.956" /><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m6.18 5.276 3.1 3.899" /></svg>
                    </div>
                    <h1 className="header__title">КИНО</h1>
                </NavLink>
                <SearchForm
                    searchQuery={searchQuery}
                    setSearchQuery={setSearchQuery}
                />
                <div className="header__user-menu">
                    <nav className={`header__navigation ${isMenuOpen ? 'header__navigation--open' : ''}`}>
                        {username && (
                            <span className='header__mobile-user-name'>
                                {username}
                            </span>
                        )}
                        <NavLink
                            className="header__link"
                            to='/'
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Главная
                        </NavLink>
                        <NavLink
                            className="header__link"
                            to='/catalog'
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Каталог
                        </NavLink>
                        <NavLink
                            className="header__link"
                            to='/favorites'
                            onClick={() => setIsMenuOpen(false)}
                        >
                            Избранное
                        </NavLink>
                    </nav>
                    {username ?
                        <div className='header__profile'>
                            <span className='header__user-name'>{username}</span>
                            <button
                                className="header__button-exit"
                                type="button" aria-label="выйти"
                                onClick={handleLogout}
                            >
                                <LogOut />
                            </button>
                        </div>
                        :
                        <>
                            <button
                                className="header__button-authorization"
                                type="button"
                                aria-label="войти"
                                onClick={() => setIsAuthOpen(true)}
                            >
                                <LogIn />
                            </button>

                            <AuthModal
                                isOpen={isAuthOpen}
                                onClose={() => setIsAuthOpen(false)}
                            >
                                <AuthForm
                                    key={isAuthOpen ? 'open' : 'closed'}
                                    onLogin={handleLoginAndClose}
                                />
                            </AuthModal>
                        </>
                    }
                    <BurgerButton
                        isOpen={isMenuOpen}
                        onClick={toggleMenu}
                    />
                </div>
            </div>
            {isMenuOpen && (
                <div
                    className="header__overlay"
                    onClick={() => setIsMenuOpen(false)}
                />
            )}
        </header>
    )
}

export default Header