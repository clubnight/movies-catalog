import { NavLink } from "react-router-dom"

const Footer = () => {

    return (
        <footer className="footer">
            <div className='footer__container container'>
                <div className="footer__about">
                    <NavLink className="footer__brand" to='/'>
                        <div className="footer__logo">
                            <svg xmlns="http://www.w3.org/2000/svg" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clapperboard-icon lucide-clapperboard"><path d="m12.296 3.464 3.02 3.956" /><path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3z" /><path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><path d="m6.18 5.276 3.1 3.899" /></svg>
                        </div>
                        <span className="footer__title">КИНО</span>
                    </NavLink>
                    <div className="footer__info">
                        <p className="footer__copy">© 2026 Учебный проект</p>
                        <p className="footer__status">Frontend-разработка</p>
                    </div>
                </div>
                <nav className="footer__navigation">
                    <NavLink className="footer__link" to='/'>
                        Главная
                    </NavLink>
                    <NavLink className="footer__link" to='/catalog'>
                        Каталог
                    </NavLink>
                    <NavLink className="footer__link" to='/favorites'>
                        Избранное
                    </NavLink>
                </nav>
                <div className="footer__contacts">
                    <a href="https://t.me/clubnight32" className="footer__button" target="_blank" rel="noopener noreferrer">
                        Написать автору
                    </a>
                </div>
            </div>
        </footer >
    )
}

export default Footer