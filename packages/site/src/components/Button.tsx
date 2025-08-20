interface ButtonProps {
    text: string;
    loading?: boolean;
    disabled?: boolean;
    onClick?: React.MouseEventHandler<HTMLButtonElement>;
    className?: string;
    style?: React.CSSProperties;
    color?: TColor;
}

export type TColor = "primary" | "secondary" | "danger";

const Button = ({
    text,
    loading = false,
    disabled = false,
    onClick,
    className = "",
    style,
    color = "primary",
}: ButtonProps) => {
    const base: React.CSSProperties = {
        padding: "8px 16px",
        borderRadius: "6px",
        fontWeight: 600,
        cursor: "pointer",
        border: "none",
        transition: "background-color 0.2s ease",
    };

    const colorStyles: Record<string, React.CSSProperties> = {
        primary: {
            backgroundColor: "blue",
            color: "#fff",
        },
        secondary: {
            backgroundColor: "gray",
            color: "#fff",
        },
        danger: {
            backgroundColor: "tomato",
            color: "#fff",
        },
    };

    return (
        <button
            style={{ ...base, ...colorStyles[color], ...style }}
            onClick={onClick}
            disabled={disabled || loading}
            className={className}
        >
            {loading ? "Cargando..." : text}
        </button>
    );
};

export default Button;
