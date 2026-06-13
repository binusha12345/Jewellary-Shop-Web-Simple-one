import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const Button = ({
    children,
    variant = 'primary',
    size = 'md',
    className,
    isLoading,
    ...props
}) => {
    const baseStyles = "inline-flex items-center justify-center rounded-sm font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

    const variants = {
        primary: "bg-gold-500 text-white dark:text-dark-900 hover:bg-gold-600 dark:hover:bg-gold-400 hover:shadow-[0_0_15px_rgba(212,165,44,0.4)]",
        secondary: "bg-transparent border border-gold-600 dark:border-gold-500 text-gold-600 dark:text-gold-500 hover:bg-gold-500/10",
        outline: "bg-transparent border border-black/10 dark:border-white/20 text-dark-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 hover:border-black/20 dark:hover:border-white/40",
        ghost: "bg-transparent text-dark-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/5",
        white: "bg-dark-900 dark:bg-white text-white dark:text-dark-900 hover:opacity-90"
    };

    const sizes = {
        sm: "text-sm px-4 py-2",
        md: "text-base px-6 py-3",
        lg: "text-lg px-8 py-4",
        icon: "p-2"
    };

    return (
        <motion.button
            whileTap={{ scale: 0.98 }}
            className={twMerge(baseStyles, variants[variant], sizes[size], className)}
            {...props}
        >
            {isLoading ? (
                <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
            ) : null}
            {children}
        </motion.button>
    );
};

export default Button;
