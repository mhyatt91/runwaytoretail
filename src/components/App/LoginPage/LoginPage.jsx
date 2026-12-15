import "./LoginPage.css";
import { useForm } from "../../../hooks/useForm";

function LoginPage({ onLogin, onSignUpClick, errorMessage }) {
  const { values, errors, isValid, handleChange } = useForm({
    username: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isValid) return;
    onLogin(values);
  };

  return (
    <section className="login">
      <form className="login__form" onSubmit={handleSubmit} noValidate>
        <h1 className="login__title">Designer Login</h1>
        <label className="login__label" htmlFor="username">
          Username
        </label>
        <input
          className={`login__input ${errors.username ? "login__input_invalid" : ""}`}
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          value={values.username}
          onChange={handleChange}
          minLength={3}
          required
        />
        <span className="login__error">{errors.username}</span>
        <label className="login__label" htmlFor="password">
          Password
        </label>
        <input
          className={`login__input ${errors.password ? "login__input_invalid" : ""}`}
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          minLength={6}
          required
        />
        <span className="login__error">{errors.password}</span>
        {errorMessage && (
          <span className="login__error" role="alert">
            {errorMessage}
          </span>
        )}
        <button type="submit" className="login__submit-btn" disabled={!isValid}>
          Log in
        </button>
        <button
          type="button"
          className="login__signup-btn"
          onClick={onSignUpClick}
        >
          Sign Up
        </button>
      </form>
    </section>
  );
}

export default LoginPage;
