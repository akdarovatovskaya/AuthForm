import { describe, expect, it } from "vitest";

import { validateEmail, validatePassword, authenticate, isAuthSession } from "../auth";

describe("Валидация электронной почты", () => {
    it("отклоняет пустую электронную почту", () => {
        expect(validateEmail("")).toBe("Введите электронную почту");
    });

    it("отклоняет строку из пробелов", () => {
        expect(validateEmail("   ")).toBe("Введите электронную почту");
    });

    it("отклоняет адрес без символа @", () => {
        expect(validateEmail("examplemail.com")).toBe("Введите корректный адрес электронной почты");
    });

    it("отклоняет адрес без домена", () => {
        expect(validateEmail("example@")).toBe("Введите корректный адрес электронной почты");
    });

    it("отклоняет адрес без доменной зоны", () => {
        expect(validateEmail("example@mail")).toBe("Введите корректный адрес электронной почты");
    });

    it("принимает корректную электронную почту", () => {
        expect(validateEmail("example@mail.com")).toBe("");
    });
});

describe("Валидация пароля", () => {
    it("отклоняет пустой пароль", () => {
        expect(validatePassword("")).toBe("Введите пароль");
    });

    it("отклоняет пароль короче восьми символов", () => {
        expect(validatePassword("1234567")).toBe("Пароль должен содержать минимум 8 символов");
    });

    it("принимает пароль из восьми символов", () => {
        expect(validatePassword("12345678")).toBe("");
    });

    it("принимает пароль длиннее восьми символов", () => {
        expect(validatePassword("Example2026!")).toBe("");
    });
});

describe("Авторизация пользователя", () => {
    it("принимает правильную почту и пароль", () => {
        expect(authenticate("example@mail.com", "Example2026!")).toBe(true);
    });

    it("отклоняет неправильную почту", () => {
        expect(authenticate("wrong@mail.com", "Example2026!")).toBe(false);
    });

    it("отклоняет неправильный пароль", () => {
        expect(authenticate("example@mail.com", "WrongPassword")).toBe(false);
    });

    it("отклоняет неправильную почту и пароль", () => {
        expect(authenticate("wrong@mail.com", "WrongPassword")).toBe(false);
    });
});

describe("Проверка структуры сессии", () => {
    it("принимает корректную структуру сессии", () => {
        expect(
            isAuthSession({
                email: "example@mail.com",
                isAuthenticated: true
            })
        ).toBe(true);
    });

    it("отклоняет null", () => {
        expect(isAuthSession(null)).toBe(false);
    });

    it("отклоняет строку вместо объекта", () => {
        expect(isAuthSession("invalid session")).toBe(false);
    });

    it("отклоняет объект без электронной почты", () => {
        expect(
            isAuthSession({
                isAuthenticated: true
            })
        ).toBe(false);
    });

    it("отклоняет электронную почту неверного типа", () => {
        expect(
            isAuthSession({
                email: 123,
                isAuthenticated: true
            })
        ).toBe(false);
    });

    it("отклоняет статус авторизации неверного типа", () => {
        expect(
            isAuthSession({
                email: "example@mail.com",
                isAuthenticated: "true"
            })
        ).toBe(false);
    });
});
