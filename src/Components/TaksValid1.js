import React, { useState } from "react";
import "../App.css";
export function UserForm() {
  const [state, setState] = useState({
    login: "",
    password: "",
    loginValid: false,
    passwordValid: false,
  });

  const validateLogin = (val) => val.length >= 3;
  const validatePassword = (val) => val.length >= 6;

  const handleChange = (e) => {
    const { name, value } = e.target;
    const isValid = name === "login" ? validateLogin(value) : validatePassword(value);
    setState({ ...state, [name]: value, [`${name}Valid`]: isValid });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (state.loginValid && state.passwordValid) {
      alert(`Вход выполнен: ${state.login}`);
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-header">АВТОРИЗАЦИЯ</div>
      <form className="auth-body" onSubmit={handleSubmit}>
        <div className="input-group">
          <input
            type="text"
            name="login"
            placeholder="Логин"
            value={state.login}
            onChange={handleChange}
            className={!state.loginValid && state.login ? "invalid-input" : ""}
          />
          <input
            type="password"
            name="password"
            placeholder="••••••"
            value={state.password}
            onChange={handleChange}
            className={!state.passwordValid && state.password ? "invalid-input" : ""}
          />
        </div>
        <div className="auth-footer">
          <a href="#" className="forgot-password">Забыли пароль?</a>
          <button type="submit" className="login-button">ВОЙТИ</button>
        </div>
      </form>
    </div>
  );
}