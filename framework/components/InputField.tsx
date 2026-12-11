import type { Ref } from "react";

interface InputFieldProps {
    id: string;
    label: string;
    type: "email" | "text";
    placeholder: string;
    autoComplete: string;
    value: string;
    error: string;
    onChange: (value: string) => void;
    inputRef: Ref<HTMLInputElement>;
}

export default function InputField({
    id,
    label,
    type,
    placeholder,
    autoComplete,
    value,
    error,
    onChange,
    inputRef
}: InputFieldProps) {
    return (
        <div className="form-group">
            <label htmlFor={id}>{label}</label>

            <input
                ref={inputRef}
                type={type}
                id={id}
                name={id}
                placeholder={placeholder}
                autoComplete={autoComplete}
                value={value}
                onChange={(event) => onChange(event.target.value)}
                aria-describedby={`${id}-error`}
                aria-invalid={Boolean(error)}
                required
            />

            <span className="error-message" id={`${id}-error`} aria-live="polite">
                {error}
            </span>
        </div>
    );
}
