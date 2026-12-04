import "./LoginPage.css";
import { useForm } from "../../../hooks/useForm";

function LoginPage({ onLogin }) {
  const { values, handleChange } = useForm({ username: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin(values);
  };

  return (
    <section className="login">
      <form className="login__form" onSubmit={handleSubmit}>
        <h1 className="login__title">Designer Login</h1>

        <label className="login__label" htmlFor="username">
          Username
        </label>
        <input
          className="login__input"
          id="username"
          name="username"
          type="text"
          autoComplete="username"
          value={values.username}
          onChange={handleChange}
          required
        />

        <label className="login__label" htmlFor="password">
          Password
        </label>
        <input
          className="login__input"
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          required
        />

        <button type="submit" className="login__submit-btn">
          Log in
        </button>

        <div className="login__links">
          <button type="button" className="login__link">
            Forgot username?
          </button>
          <span className="login__divider">|</span>
          <button type="button" className="login__link">
            Forgot password?
          </button>
        </div>
      </form>
    </section>
  );
}

export default LoginPage;
