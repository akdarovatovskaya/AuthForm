interface DemoUser {
    readonly email: string;
    readonly password: string;
}

export interface AuthSession {
    email: string;
    isAuthenticated: boolean;
}

export const DEMO_USER: DemoUser = {
    email: "example@mail.com",
    password: "Example2026!"
};

export function validateEmail(value: string): string {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (value.trim() === "") {
        return "Введите электронную почту";
    }

    if (!emailPattern.test(value)) {
        return "Введите корректный адрес электронной почты";
    }

    return "";
}

export function validatePassword(value: string): string {
    if (value === "") {
        return "Введите пароль";
    }

    if (value.length < 8) {
        return "Пароль должен содержать минимум 8 символов";
    }

    return "";
}

export function authenticate(email: string, password: string): boolean {
    return email === DEMO_USER.email && password === DEMO_USER.password;
}

export function isAuthSession(value: unknown): value is AuthSession {
    return (
        typeof value === "object" &&
        value !== null &&
        "email" in value &&
        typeof value.email === "string" &&
        "isAuthenticated" in value &&
        typeof value.isAuthenticated === "boolean"
    );
}
