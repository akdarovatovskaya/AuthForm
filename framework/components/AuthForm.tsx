import { useRef } from "react";
import type { SubmitEvent } from "react";

import { useAuth } from "../hooks/useAuth";

import InputField from "./InputField";
import PasswordField from "./PasswordField";
import SocialButton from "./SocialButton";
import FormMessage from "./FormMessage";

import bowDiamond from "../assets/bow-diamond-2.png";

export default function AuthForm() {
    const auth = useAuth();

    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);

    function restartErrorAnimation(input: HTMLInputElement | null, error: string): void {
        if (!input || !error) {
            return;
        }

        input.removeAttribute("aria-invalid");
        void input.offsetWidth;
        input.setAttribute("aria-invalid", "true");
    }

    function handleSubmit(event: SubmitEvent<HTMLFormElement>): void {
        event.preventDefault();

        const errors = auth.handleSubmit();

        restartErrorAnimation(emailRef.current, errors.email);
        restartErrorAnimation(passwordRef.current, errors.password);

        if (errors.email) {
            emailRef.current?.focus();
        } else if (errors.password) {
            passwordRef.current?.focus();
        }
    }

    return (
        <section className="auth-card" aria-labelledby="auth-title">
            <div className="bow" aria-hidden="true">
                <img src={bowDiamond} alt="" />
            </div>

            <h1 id="auth-title">Авторизация</h1>
            <p className="subtitle">Войдите в свой аккаунт</p>

            <div className="social-buttons">
                <SocialButton provider="google" onClick={auth.handleSocialLogin} />

                <SocialButton provider="github" onClick={auth.handleSocialLogin} />
            </div>

            <div className="separator">
                <span>или</span>
            </div>

            <form id="login-form" noValidate onSubmit={handleSubmit}>
                <InputField
                    id="email"
                    label="Электронная почта"
                    type="email"
                    placeholder="Введите email"
                    autoComplete="username"
                    value={auth.email}
                    error={auth.errors.email}
                    onChange={auth.handleEmailChange}
                    inputRef={emailRef}
                />

                <PasswordField
                    value={auth.password}
                    error={auth.errors.password}
                    isVisible={auth.isPasswordVisible}
                    onChange={auth.handlePasswordChange}
                    onToggle={auth.handleTogglePassword}
                    inputRef={passwordRef}
                />

                <div className="form-options">
                    <label className="remember-label">
                        <input
                            type="checkbox"
                            id="remember"
                            name="remember"
                            checked={auth.remember}
                            onChange={(event) => auth.handleRememberChange(event.target.checked)}
                        />
                        Запомнить меня
                    </label>

                    <button
                        type="button"
                        id="forgot-password"
                        className="text-button"
                        onClick={auth.handleForgotPassword}
                    >
                        Забыли пароль?
                    </button>
                </div>

                <button type="submit" className="login-button" id="login-button">
                    Войти
                    <span aria-hidden="true">→</span>
                </button>

                <FormMessage text={auth.message.text} type={auth.message.type} />
            </form>

            <p className="register-text">
                Нет аккаунта?{" "}
                <button
                    type="button"
                    id="register-button"
                    className="text-button"
                    onClick={auth.handleRegister}
                >
                    Зарегистрироваться
                </button>
            </p>
        </section>
    );
}
