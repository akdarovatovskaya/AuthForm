import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";

import AuthForm from "../components/AuthForm";
import { DEMO_USER } from "../auth";

function setup() {
    const user = userEvent.setup();

    render(<AuthForm />);

    return {
        user,
        email: screen.getByLabelText("Электронная почта"),
        password: screen.getByLabelText("Пароль", { exact: true }),
        remember: screen.getByRole("checkbox", {
            name: "Запомнить меня"
        }),
        submit: screen.getByRole("button", {
            name: "Войти"
        })
    };
}

describe("Отображение интерфейса", () => {
    it("отображает заголовок и поля авторизации", () => {
        const { email, password, remember, submit } = setup();

        expect(
            screen.getByRole("heading", {
                name: "Авторизация"
            })
        ).toBeInTheDocument();

        expect(email).toBeInTheDocument();
        expect(password).toBeInTheDocument();
        expect(remember).toBeInTheDocument();
        expect(submit).toBeInTheDocument();
    });

    it("отображает дополнительные кнопки", () => {
        setup();

        expect(
            screen.getByRole("button", {
                name: "Войти через Google"
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: "Войти через GitHub"
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: "Забыли пароль?"
            })
        ).toBeInTheDocument();

        expect(
            screen.getByRole("button", {
                name: "Зарегистрироваться"
            })
        ).toBeInTheDocument();
    });
});

describe("Валидация формы", () => {
    it("отображает ошибки при отправке пустой формы", async () => {
        const { user, email, password, submit } = setup();

        await user.click(submit);

        expect(screen.getByText("Введите электронную почту")).toBeInTheDocument();

        expect(screen.getByText("Введите пароль")).toBeInTheDocument();

        expect(email).toHaveAttribute("aria-invalid", "true");
        expect(password).toHaveAttribute("aria-invalid", "true");
    });

    it("отклоняет некорректную электронную почту", async () => {
        const { user, email, password, submit } = setup();

        await user.type(email, "incorrect-email");
        await user.type(password, DEMO_USER.password);
        await user.click(submit);

        expect(screen.getByText("Введите корректный адрес электронной почты")).toBeInTheDocument();
    });

    it("отклоняет слишком короткий пароль", async () => {
        const { user, email, password, submit } = setup();

        await user.type(email, DEMO_USER.email);
        await user.type(password, "123");
        await user.click(submit);

        expect(screen.getByText("Пароль должен содержать минимум 8 символов")).toBeInTheDocument();
    });

    it("переводит фокус на ошибочное поле", async () => {
        const { user, email, password, submit } = setup();

        await user.click(submit);

        expect(email).toHaveFocus();

        await user.type(email, DEMO_USER.email);
        await user.click(submit);

        expect(password).toHaveFocus();
    });

    it("очищает ошибку при изменении значения поля", async () => {
        const { user, email, submit } = setup();

        await user.click(submit);

        expect(screen.getByText("Введите электронную почту")).toBeInTheDocument();

        await user.type(email, DEMO_USER.email);

        expect(screen.queryByText("Введите электронную почту")).not.toBeInTheDocument();

        expect(email).toHaveAttribute("aria-invalid", "false");
    });
});

describe("Управление видимостью пароля", () => {
    it("скрывает пароль по умолчанию", () => {
        const { password } = setup();

        expect(password).toHaveAttribute("type", "password");
    });

    it("отображает пароль при нажатии на кнопку", async () => {
        const { user, password } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Показать пароль"
            })
        );

        expect(password).toHaveAttribute("type", "text");

        expect(
            screen.getByRole("button", {
                name: "Скрыть пароль"
            })
        ).toBeInTheDocument();
    });

    it("повторно скрывает пароль", async () => {
        const { user, password } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Показать пароль"
            })
        );

        await user.click(
            screen.getByRole("button", {
                name: "Скрыть пароль"
            })
        );

        expect(password).toHaveAttribute("type", "password");
    });
});

describe("Авторизация пользователя", () => {
    it("отклоняет неверные учётные данные", async () => {
        const { user, email, password, submit } = setup();

        await user.type(email, DEMO_USER.email);
        await user.type(password, "WrongPassword123");
        await user.click(submit);

        expect(screen.getByRole("status")).toHaveTextContent(
            "Неверная электронная почта или пароль"
        );

        expect(screen.getByRole("status")).toHaveAttribute("data-type", "error");

        expect(localStorage.getItem("authSession")).toBeNull();
        expect(sessionStorage.getItem("authSession")).toBeNull();
    });

    it("выполняет успешную авторизацию", async () => {
        const { user, email, password, submit } = setup();

        await user.type(email, DEMO_USER.email);
        await user.type(password, DEMO_USER.password);
        await user.click(submit);

        expect(screen.getByRole("status")).toHaveTextContent("Вы успешно вошли в аккаунт! 🎀");

        expect(screen.getByRole("status")).toHaveAttribute("data-type", "success");
    });
});

describe("Управление демонстрационной сессией", () => {
    const session = {
        email: DEMO_USER.email,
        isAuthenticated: true
    };

    it("сохраняет временную сессию в sessionStorage", async () => {
        const { user, email, password, submit } = setup();

        await user.type(email, DEMO_USER.email);
        await user.type(password, DEMO_USER.password);
        await user.click(submit);

        expect(sessionStorage.getItem("authSession")).toBe(JSON.stringify(session));

        expect(localStorage.getItem("authSession")).toBeNull();
    });

    it("сохраняет постоянную сессию в localStorage", async () => {
        const { user, email, password, remember, submit } = setup();

        await user.type(email, DEMO_USER.email);
        await user.type(password, DEMO_USER.password);
        await user.click(remember);
        await user.click(submit);

        expect(localStorage.getItem("authSession")).toBe(JSON.stringify(session));

        expect(sessionStorage.getItem("authSession")).toBeNull();
    });

    it("восстанавливает сохранённую сессию", () => {
        localStorage.setItem("authSession", JSON.stringify(session));

        const { email, password, remember } = setup();

        expect(email).toHaveValue(DEMO_USER.email);
        expect(password).toHaveValue("");
        expect(remember).toBeChecked();

        expect(screen.getByRole("status")).toHaveTextContent(
            "С возвращением! Ваша сессия восстановлена 🎀"
        );
    });

    it("переносит сессию при снятии галочки запоминания", async () => {
        localStorage.setItem("authSession", JSON.stringify(session));

        const { user, remember } = setup();

        expect(remember).toBeChecked();

        await user.click(remember);

        expect(remember).not.toBeChecked();

        expect(localStorage.getItem("authSession")).toBeNull();

        expect(sessionStorage.getItem("authSession")).toBe(JSON.stringify(session));
    });
});

describe("Дополнительные кнопки", () => {
    it("отображает уведомление при входе через Google", async () => {
        const { user } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Войти через Google"
            })
        );

        expect(screen.getByRole("status")).toHaveTextContent(
            "Вход через Google пока недоступен. Это учебный проект."
        );

        expect(screen.getByRole("status")).toHaveAttribute("data-type", "info");
    });

    it("отображает уведомление при входе через GitHub", async () => {
        const { user } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Войти через GitHub"
            })
        );

        expect(screen.getByRole("status")).toHaveTextContent(
            "Вход через GitHub пока недоступен. Это учебный проект."
        );
    });

    it("отображает уведомление о восстановлении пароля", async () => {
        const { user } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Забыли пароль?"
            })
        );

        expect(screen.getByRole("status")).toHaveTextContent(
            "Восстановление пароля пока недоступно в учебной версии."
        );
    });

    it("отображает уведомление о регистрации", async () => {
        const { user } = setup();

        await user.click(
            screen.getByRole("button", {
                name: "Зарегистрироваться"
            })
        );

        expect(screen.getByRole("status")).toHaveTextContent(
            "Регистрация пока недоступна. Используйте демонстрационный аккаунт."
        );
    });
});
