import type { MessageType } from "../hooks/useAuth";

interface FormMessageProps {
    text: string;
    type: MessageType;
}

export default function FormMessage({ text, type }: FormMessageProps) {
    return (
        <p id="form-message" role="status" aria-live="polite" data-type={type}>
            {text}
        </p>
    );
}
