import "./ModalWithForm.css";

const ModalWithForm = ({
  title,
  buttonText,
  isOpen,
  isValid = true,
  onClose,
  onSubmit,
  children,
}) => {
  return (
    <div className={`modal ${isOpen ? "modal_opened" : ""}`}>
      <div className="modal__content">
        <h2 className="modal__title">{title}</h2>
        <button
          type="button"
          className="modal__close"
          onClick={onClose}
          aria-label="Close"
        >
          ×
        </button>
        <form className="modal__form" onSubmit={onSubmit} noValidate>
          {children}
          <button type="submit" className="modal__submit" disabled={!isValid}>
            {buttonText}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ModalWithForm;
