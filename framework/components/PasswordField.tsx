import type { Ref } from "react";

interface PasswordFieldProps {
    value: string;
    error: string;
    isVisible: boolean;
    onChange: (value: string) => void;
    onToggle: () => void;
    inputRef: Ref<HTMLInputElement>;
}

export default function PasswordField({
    value,
    error,
    isVisible,
    onChange,
    onToggle,
    inputRef
}: PasswordFieldProps) {
    return (
        <div className="form-group">
            <label htmlFor="password">Пароль</label>

            <div className="password-wrapper">
                <input
                    ref={inputRef}
                    type={isVisible ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="Введите пароль"
                    autoComplete="current-password"
                    minLength={8}
                    value={value}
                    onChange={(event) => onChange(event.target.value)}
                    aria-describedby="password-error"
                    aria-invalid={Boolean(error)}
                    required
                />

                <button
                    type="button"
                    id="toggle-password"
                    className={`toggle-password${isVisible ? " is-visible" : ""}`}
                    aria-label={isVisible ? "Скрыть пароль" : "Показать пароль"}
                    aria-controls="password"
                    onClick={onToggle}
                >
                    <svg
                        className="eye-open"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path
                            d="M2 12s3.6-7 10-7 10 7 10 7
                            -3.6 7-10 7S2 12 2 12Z"
                        />

                        <circle cx="12" cy="12" r="3" />
                    </svg>

                    <svg
                        className="eye-closed"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                    >
                        <path
                            d="M3 3l18 18
                            M10.6 5.1A11 11 0 0 1 12 5
                            c6.4 0 10 7 10 7a17 17 0 0 1-3 3.8
                            M6.2 6.2C3.5 8.3 2 12 2 12
                            s3.6 7 10 7a10 10 0 0 0 5-1.3
                            M9.9 9.9a3 3 0 0 0 4.2 4.2"
                        />
                    </svg>
                </button>
            </div>

            <span className="error-message" id="password-error" aria-live="polite">
                {error}
            </span>
        </div>
    );
}
