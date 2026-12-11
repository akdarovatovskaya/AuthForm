import { useState } from "react";

import { DEMO_USER, authenticate, validateEmail, validatePassword, isAuthSession } from "../auth";

import type { AuthSession } from "../auth";

export type MessageType = "success" | "error" | "info" | "";

export type SocialProvider = "google" | "github";

interface FormMessage {
    text: string;
    type: MessageType;
}

interface FormErrors {
    email: string;
    password: string;
}

interface InitialSession {
    email: string;
    remember: boolean;
    message: FormMessage;
}

function restoreSession(): InitialSession {
    const initialSession: InitialSession = {
        email: "",
        remember: false,
        message: {
            text: "",
            type: ""
        }
    };

    try {
        const savedSession = localStorage.getItem("authSession");
        const temporarySession = sessionStorage.getItem("authSession");

        const sessionData = savedSession || temporarySession;

        if (!sessionData) {
            return initialSession;
        }

        const session: unknown = JSON.parse(sessionData);

        if (
            isAuthSession(session) &&
            session.isAuthenticated === true &&
            session.email === DEMO_USER.email
        ) {
            return {
                email: session.email,
                remember: Boolean(savedSession),
                message: {
                    text: "С возвращением! Ваша сессия восстановлена 🎀",
                    type: "success"
                }
            };
        }
    } catch (error: unknown) {
        console.warn("Не удалось восстановить сессию", error);
    }

    return initialSession;
}

function saveSession(email: string, remember: boolean): void {
    const session: AuthSession = {
        email,
        isAuthenticated: true
    };

    try {
        localStorage.removeItem("authSession");
        sessionStorage.removeItem("authSession");

        const storage = remember ? localStorage : sessionStorage;

        storage.setItem("authSession", JSON.stringify(session));
    } catch (error: unknown) {
        console.warn("Не удалось сохранить сессию", error);
    }
}

export function useAuth() {
    const [initialSession] = useState(restoreSession);

    const [email, setEmail] = useState(initialSession.email);
    const [password, setPassword] = useState("");
    const [remember, setRemember] = useState(initialSession.remember);
    const [isPasswordVisible, setIsPasswordVisible] = useState(false);

    const [errors, setErrors] = useState<FormErrors>({
        email: "",
        password: ""
    });

    const [message, setMessage] = useState<FormMessage>(initialSession.message);

    function showMessage(text: string, type: MessageType): void {
        setMessage({ text, type });
    }

    function handleEmailChange(value: string): void {
        setEmail(value);

        setErrors((previous) => ({
            ...previous,
            email: ""
        }));

        showMessage("", "");
    }

    function handlePasswordChange(value: string): void {
        setPassword(value);

        setErrors((previous) => ({
            ...previous,
            password: ""
        }));

        showMessage("", "");
    }

    function handleTogglePassword(): void {
        setIsPasswordVisible((previous) => !previous);
    }

    function handleRememberChange(checked: boolean): void {
        setRemember(checked);

        if (!checked) {
            try {
                const savedSession = localStorage.getItem("authSession");

                if (savedSession) {
                    sessionStorage.setItem("authSession", savedSession);
                    localStorage.removeItem("authSession");
                }
            } catch (error: unknown) {
                console.warn("Не удалось изменить сессию", error);
            }
        }
    }

    function handleSubmit(): FormErrors {
        showMessage("", "");

        const emailValue = email.trim();

        const validationErrors: FormErrors = {
            email: validateEmail(emailValue),
            password: validatePassword(password)
        };

        setErrors(validationErrors);

        if (validationErrors.email || validationErrors.password) {
            return validationErrors;
        }

        if (authenticate(emailValue, password)) {
            saveSession(emailValue, remember);

            showMessage("Вы успешно вошли в аккаунт! 🎀", "success");
        } else {
            showMessage("Неверная электронная почта или пароль", "error");
        }

        return validationErrors;
    }

    function handleSocialLogin(provider: SocialProvider): void {
        const providerName = provider === "google" ? "Google" : "GitHub";

        showMessage(`Вход через ${providerName} пока недоступен. Это учебный проект.`, "info");
    }

    function handleForgotPassword(): void {
        showMessage("Восстановление пароля пока недоступно в учебной версии.", "info");
    }

    function handleRegister(): void {
        showMessage("Регистрация пока недоступна. Используйте демонстрационный аккаунт.", "info");
    }

    return {
        email,
        password,
        remember,
        isPasswordVisible,
        errors,
        message,
        handleEmailChange,
        handlePasswordChange,
        handleTogglePassword,
        handleRememberChange,
        handleSubmit,
        handleSocialLogin,
        handleForgotPassword,
        handleRegister
    };
}
