import heartGlass from "../assets/heart-glass.png";
import heartGlass2 from "../assets/heart-glass-2.png";
import heartSmall from "../assets/heart-small.png";
import bowSmall from "../assets/bow-small.png";

const floatingDecorations = [
    { src: heartGlass, className: "heart-1" },
    { src: heartGlass2, className: "heart-2" },
    { src: heartSmall, className: "heart-3" },
    { src: heartSmall, className: "heart-4" },
    { src: bowSmall, className: "bow-1" },
    { src: bowSmall, className: "bow-2" },
    { src: bowSmall, className: "bow-3" }
];

const sparkles = ["✦", "✧", "✦", "✧", "✦"];

export default function Decorations() {
    return (
        <div className="decorations" aria-hidden="true">
            {floatingDecorations.map((decoration) => (
                <img
                    key={decoration.className}
                    src={decoration.src}
                    className={`floating ${decoration.className}`}
                    alt=""
                />
            ))}

            {sparkles.map((sparkle, index) => (
                <span key={`sparkle-${index + 1}`} className={`sparkle sparkle-${index + 1}`}>
                    {sparkle}
                </span>
            ))}
        </div>
    );
}
