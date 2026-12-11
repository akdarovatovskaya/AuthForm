import { DEMO_USER, authenticate, validateEmail, validatePassword, isAuthSession } from "./auth";

import type { AuthSession } from "./auth";

type MessageType = "success" | "error" | "info" | "";

function getElement<T extends HTMLElement>(id: string, elementType: new () => T): T {
    const element = document.getElementById(id);

    if (!(element instanceof elementType)) {
        throw new Error(`Элемент "${id}" отсутствует или имеет неверный тип`);
    }

    return element;
}

const form = getElement("login-form", HTMLFormElement);
const email = getElement("email", HTMLInputElement);
const password = getElement("password", HTMLInputElement);
const remember = getElement("remember", HTMLInputElement);

const emailError = getElement("email-error", HTMLSpanElement);
const passwordError = getElement("password-error", HTMLSpanElement);
const formMessage = getElement("form-message", HTMLParagraphElement);

const togglePassword = getElement("toggle-password", HTMLButtonElement);
const forgotPassword = getElement("forgot-password", HTMLButtonElement);
const registerButton = getElement("register-button", HTMLButtonElement);

const socialButtons = document.querySelectorAll<HTMLButtonElement>(".social-button");

function showError(input: HTMLInputElement, errorElement: HTMLElement, message: string): void {
    errorElement.textContent = message;

    input.removeAttribute("aria-invalid");

    if (message) {
        void input.offsetWidth;
        input.setAttribute("aria-invalid", "true");
    } else {
        input.setAttribute("aria-invalid", "false");
    }
}

function clearError(input: HTMLInputElement, errorElement: HTMLElement): void {
    errorElement.textContent = "";
    input.setAttribute("aria-invalid", "false");
}

function showMessage(message: string, type: MessageType): void {
    formMessage.textContent = message;
    formMessage.dataset["type"] = type;
}

form.addEventListener("submit", (event: SubmitEvent): void => {
    event.preventDefault();

    showMessage("", "");

    const emailValue = email.value.trim();
    const passwordValue = password.value;

    const emailValidation = validateEmail(emailValue);
    const passwordValidation = validatePassword(passwordValue);

    showError(email, emailError, emailValidation);
    showError(password, passwordError, passwordValidation);

    if (emailValidation || passwordValidation) {
        if (emailValidation) {
            email.focus();
        } else {
            password.focus();
        }

        return;
    }

    if (authenticate(emailValue, passwordValue)) {
        saveSession(emailValue);

        showMessage("Вы успешно вошли в аккаунт! 🎀", "success");
    } else {
        showMessage("Неверная электронная почта или пароль", "error");
    }
});

email.addEventListener("input", (): void => {
    clearError(email, emailError);
    showMessage("", "");
});

password.addEventListener("input", (): void => {
    clearError(password, passwordError);
    showMessage("", "");
});

togglePassword.addEventListener("click", (): void => {
    const isHidden = password.type === "password";

    password.type = isHidden ? "text" : "password";

    togglePassword.setAttribute("aria-label", isHidden ? "Скрыть пароль" : "Показать пароль");

    togglePassword.classList.toggle("is-visible", isHidden);
});

function saveSession(emailValue: string): void {
    const session: AuthSession = {
        email: emailValue,
        isAuthenticated: true
    };

    try {
        localStorage.removeItem("authSession");
        sessionStorage.removeItem("authSession");

        const storage: Storage = remember.checked ? localStorage : sessionStorage;

        storage.setItem("authSession", JSON.stringify(session));
    } catch (error: unknown) {
        console.warn("Не удалось сохранить сессию", error);
    }
}

function restoreSession(): void {
    try {
        const savedSession = localStorage.getItem("authSession");
        const temporarySession = sessionStorage.getItem("authSession");

        const sessionData = savedSession || temporarySession;

        if (!sessionData) {
            return;
        }

        const session: unknown = JSON.parse(sessionData);

        if (
            isAuthSession(session) &&
            session.isAuthenticated === true &&
            session.email === DEMO_USER.email
        ) {
            email.value = session.email;
            remember.checked = Boolean(savedSession);

            showMessage("С возвращением! Ваша сессия восстановлена 🎀", "success");
        }
    } catch (error: unknown) {
        console.warn("Не удалось восстановить сессию", error);
    }
}

restoreSession();

remember.addEventListener("change", (): void => {
    if (!remember.checked) {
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
});

socialButtons.forEach((button): void => {
    button.addEventListener("click", (): void => {
        const provider = button.dataset["provider"];

        const providerName = provider === "google" ? "Google" : "GitHub";

        showMessage(`Вход через ${providerName} пока недоступен. Это учебный проект.`, "info");
    });
});

forgotPassword.addEventListener("click", (): void => {
    showMessage("Восстановление пароля пока недоступно в учебной версии.", "info");
});

registerButton.addEventListener("click", (): void => {
    showMessage("Регистрация пока недоступна. Используйте демонстрационный аккаунт.", "info");
});
