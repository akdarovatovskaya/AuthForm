import type { SocialProvider } from "../hooks/useAuth";

interface SocialButtonProps {
    provider: SocialProvider;
    onClick: (provider: SocialProvider) => void;
}

export default function SocialButton({ provider, onClick }: SocialButtonProps) {
    const providerName = provider === "google" ? "Google" : "GitHub";

    return (
        <button
            type="button"
            className="social-button"
            data-provider={provider}
            onClick={() => onClick(provider)}
        >
            Войти через {providerName}
        </button>
    );
}
