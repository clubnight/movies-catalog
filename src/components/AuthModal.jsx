const AuthModal = ({ isOpen, onClose, children }) => {
    if (!isOpen) return null

    return (
        <div
            className='auth-modal__backdrop'
            onMouseDown={event => {
                if (event.target === event.currentTarget) {
                    onClose()
                }
            }}
        >
            <div className='auth-modal'
                onClick={event => event.stopPropagation()}
            >
                {children}
                <button
                    className="auth-modal__close"
                    onClick={onClose}
                    type="button"
                    aria-label="Закрыть"
                >
                    ✕
                </button>
            </div>
        </div>
    )
}

export default AuthModal