import ModalWithForm from "../ModalWithForm/ModalWithForm";
import { useForm } from "../../../hooks/useForm";

const SignupModal = ({ isOpen, onSignup, onClose }) => {
  const { values, errors, isValid, handleChange, resetForm } = useForm({
    name: "",
    username: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onSignup(values);
    resetForm();
  };

  return (
    <ModalWithForm
      title="Sign Up"
      buttonText="Sign Up"
      isOpen={isOpen}
      isValid={isValid}
      onClose={onClose}
      onSubmit={handleSubmit}
    >
      <label className="modal__label">
        Name
        <input
          className={`modal__input ${errors.name ? "modal__input_invalid" : ""}`}
          type="text"
          name="name"
          value={values.name}
          onChange={handleChange}
          minLength={2}
          required
        />
      </label>
      <span className="modal__error">{errors.name}</span>

      <label className="modal__label">
        Username
        <input
          className={`modal__input ${errors.username ? "modal__input_invalid" : ""}`}
          type="text"
          name="username"
          value={values.username}
          onChange={handleChange}
          minLength={3}
          required
        />
      </label>
      <span className="modal__error">{errors.username}</span>

      <label className="modal__label">
        Password
        <input
          className={`modal__input ${errors.password ? "modal__input_invalid" : ""}`}
          type="password"
          name="password"
          value={values.password}
          onChange={handleChange}
          minLength={6}
          required
        />
      </label>
      <span className="modal__error">{errors.password}</span>
    </ModalWithForm>
  );
};

export default SignupModal;
