const form = document.getElementById("login-form");
const email = document.getElementById("email");
const password = document.getElementById("password");
const remember = document.getElementById("remember");

const emailError = document.getElementById("email-error");
const passwordError = document.getElementById("password-error");
const formMessage = document.getElementById("form-message");

const togglePassword = document.getElementById("toggle-password");
const forgotPassword = document.getElementById("forgot-password");
const registerButton = document.getElementById("register-button");

const socialButtons = document.querySelectorAll(".social-button");

const DEMO_USER = {
    email: "example@mail.com",
    password: "Example2026!"
};

function validateEmail(value) {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.trim() === "") {
        return "Введите электронную почту";
    }

    if (!emailPattern.test(value)) {
        return "Введите корректный адрес электронной почты";
    }

    return "";
}

function validatePassword(value) {
    if (value === "") {
        return "Введите пароль";
    }

    if (value.length < 8) {
        return "Пароль должен содержать минимум 8 символов";
    }

    return "";
}

function showError(input, errorElement, message) {
    errorElement.textContent = message;

    input.removeAttribute("aria-invalid");

    if (message) {
        void input.offsetWidth;
        input.setAttribute("aria-invalid", "true");
    } else {
        input.setAttribute("aria-invalid", "false");
    }
}

function clearError(input, errorElement) {
    errorElement.textContent = "";
    input.setAttribute("aria-invalid", "false");
}

function showMessage(message, type) {
    formMessage.textContent = message;
    formMessage.dataset.type = type;
}

form.addEventListener("submit", (event) => {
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

    if (
        emailValue === DEMO_USER.email &&
        passwordValue === DEMO_USER.password
    ) {
        saveSession(emailValue);

        showMessage("Вы успешно вошли в аккаунт! 🎀", "success");
    } else {
        showMessage("Неверная электронная почта или пароль", "error");
    }
});

email.addEventListener("input", () => {
    clearError(email, emailError);
    showMessage("", "");
});

password.addEventListener("input", () => {
    clearError(password, passwordError);
    showMessage("", "");
});

togglePassword.addEventListener("click", () => {
    const isHidden = password.type === "password";

    password.type = isHidden ? "text" : "password";

    togglePassword.setAttribute(
        "aria-label",
        isHidden ? "Скрыть пароль" : "Показать пароль"
    );

    togglePassword.querySelector("span").textContent =
        isHidden ? "🙈" : "👁";
});

function saveSession(emailValue) {
    const session = {
        email: emailValue,
        isAuthenticated: true
    };

    try {
        localStorage.removeItem("authSession");
        sessionStorage.removeItem("authSession");

        const storage = remember.checked
            ? localStorage
            : sessionStorage;

        storage.setItem(
            "authSession",
            JSON.stringify(session)
        );
    } catch (error) {
        console.warn("Не удалось сохранить сессию", error);
    }
}

function restoreSession() {
    try {
        const savedSession = localStorage.getItem("authSession");
        const temporarySession = sessionStorage.getItem("authSession");

        const sessionData = savedSession || temporarySession;

        if (!sessionData) {
            return;
        }

        const session = JSON.parse(sessionData);

        if (
            session &&
            session.isAuthenticated === true &&
            session.email === DEMO_USER.email
        ) {
            email.value = session.email;
            remember.checked = Boolean(savedSession);

            showMessage(
                "С возвращением! Ваша сессия восстановлена 🎀",
                "success"
            );
        }
    } catch (error) {
        console.warn("Не удалось восстановить сессию", error);
    }
}

restoreSession();

remember.addEventListener("change", () => {
    if (!remember.checked) {
        try {
            const savedSession = localStorage.getItem("authSession");

            if (savedSession) {
                sessionStorage.setItem("authSession", savedSession);
                localStorage.removeItem("authSession");
            }
        } catch (error) {
            console.warn("Не удалось изменить сессию", error);
        }
    }
});

socialButtons.forEach((button) => {
    button.addEventListener("click", () => {
        const provider = button.dataset.provider;

        const providerName =
            provider === "google" ? "Google" : "GitHub";

        showMessage(
            `Вход через ${providerName} пока недоступен. Это учебный проект.`,
            "info"
        );
    });
});

forgotPassword.addEventListener("click", () => {
    showMessage(
        "Восстановление пароля пока недоступно в учебной версии.",
        "info"
    );
});

registerButton.addEventListener("click", () => {
    showMessage(
        "Регистрация пока недоступна. Используйте демонстрационный аккаунт.",
        "info"
    );
});