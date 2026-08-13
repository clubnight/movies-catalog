import { useState, useEffect } from "react"

const Pagination = (props) => {
    const {
        page,
        totalPages,
        nextPage,
        prevPage,
        goToPage
    } = props

    const [isMobile, setIsMobile] = useState(window.innerWidth <= 576)

    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth <= 576)
        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        })
    }, [page])

    if (totalPages <= 1) return null

    const getPageNumbers = () => {
        const pages = []

        if (isMobile) {
            if (totalPages <= 5) {
                for (let i = 1; i <= totalPages; i++) {
                    pages.push(i)
                }
                return pages
            }

            if (page <= 2) {
                pages.push(1, 2, 3, '...', totalPages)
                return pages
            }

            if (page >= totalPages - 1) {
                pages.push(
                    1,
                    '...',
                    totalPages - 2,
                    totalPages - 1,
                    totalPages
                )
                return pages
            }

            pages.push(
                1,
                '...',
                page,
                '...',
                totalPages
            )

            return pages
        }

        if (totalPages <= 7) {
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i)
            }
            return pages
        }

        if (page <= 4) {
            pages.push(1, 2, 3, 4, 5, '...', totalPages)
            return pages
        }

        if (page >= totalPages - 3) {
            pages.push(
                1,
                '...',
                totalPages - 4,
                totalPages - 3,
                totalPages - 2,
                totalPages - 1,
                totalPages
            )
            return pages
        }

        pages.push(
            1,
            '...',
            page - 2,
            page - 1,
            page,
            page + 1,
            page + 2,
            '...',
            totalPages
        )

        return pages
    }

    return (
        <div className="pagination">
            <button
                className="pagination__button"
                disabled={page === 1}
                onClick={prevPage}
            >
                ← <span className="pagination__button-text">Предыдущая</span>
            </button>
            <div className="pagination__list">
                {getPageNumbers().map((item, index) => {
                    if (item === '...') {
                        return <span key={`dots-${index}`} className="pagination__dots">...</span>
                    }

                    return (
                        <button
                            key={item}
                            className={`pagination__button ${page === item ? 'pagination__button--active' : ''}`}
                            disabled={page === item}
                            onClick={() => goToPage(item)}
                        >
                            {item}
                        </button>
                    )
                })}
            </div>
            <button
                className="pagination__button"
                disabled={page === totalPages}
                onClick={nextPage}
            >
                <span className="pagination__button-text">Следующая</span> →
            </button>
        </div>
    )
}

export default Pagination