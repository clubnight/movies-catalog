import { useEffect, useRef } from "react"

const Modal = (props) => {
    const {
        isModalOpen,
        closeModal,
        children
    } = props

    const dialogRef = useRef(null)

    useEffect(() => {
        const dialog = dialogRef.current

        if (!dialog) return

        if (isModalOpen) {
            if (!dialog.open) {
                dialog.showModal()
            }
        } else {
            if (dialog.open) {
                dialog.close()
            }
        }
    }, [isModalOpen])

    const handleBackdropClick = (event) => {
        if (event.target === dialogRef.current) {
            closeModal()
        }
    }

    return (
        <dialog
            className="modal"
            ref={dialogRef}
            onClose={closeModal}
            onClick={handleBackdropClick}
        >
            <button
                className="modal__button"
                type="button"
                onClick={closeModal}
                aria-label="закрыть"
            >
                Закрыть
            </button>
            {children}
        </dialog>
    )
}

export default Modal