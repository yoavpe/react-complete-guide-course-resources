import classes from './Modal.module.css';

function Modal({ closeModal, children}) {
    return (
        <>
            <div className={classes.backdrop} onClick={closeModal}/>
            <dialog className={classes.modal} open={true}>
                {children}
            </dialog>
        </>
    )
}

export default Modal;