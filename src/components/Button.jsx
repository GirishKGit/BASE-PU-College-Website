import React from 'react';
import { Link } from 'react-router-dom';

const Button = ({ children, variant = 'primary', to, className = '', ...props }) => {
    const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2";

    const variants = {
        primary: "bg-accent hover:bg-accent-dark text-white focus:ring-accent",
        secondary: "bg-white border-2 border-primary text-primary hover:bg-primary/10 focus:ring-primary",
        outline: "border-2 border-white text-white hover:bg-white/10 focus:ring-white",
        ghost: "text-primary hover:bg-primary/10",
    };

    // Put className last so it can override variant styles
    const combinedClassName = `${baseStyles} ${variants[variant]} ${className}`;

    if (to) {
        return (
            <Link to={to} className={combinedClassName} {...props}>
                {children}
            </Link>
        );
    }

    return (
        <button className={combinedClassName} {...props}>
            {children}
        </button>
    );
};

export default Button;
