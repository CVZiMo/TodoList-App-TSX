import type { ReactNode } from "react";
import "./Button.css";

type ButtonProps = {
    children: ReactNode;
    onClick?: () => void;
    type?: "button" | "submit";
    variant?: "primary" | "secondary" | "danger";
    disabled?: boolean;
};

function Button ({
    children,
    onClick,
    type = "button",
    variant = "primary",
    disabled = false,
}: ButtonProps) {
    return (
        <button
            type={type}
            className={`button button--${variant}`}
            onClick={onClick}
            disabled = {disabled}
        >
            {children}
        </button>
    );
}

export default Button;