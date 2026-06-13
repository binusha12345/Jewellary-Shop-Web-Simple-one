import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Sun, Moon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../../context/CartContext';
import { useTheme } from '../../context/ThemeContext';
import Button from '../UI/Button';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const { isCartOpen, setIsCartOpen, cartCount } = useCart();
    const { theme, toggleTheme } = useTheme();
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Collections', path: '/shop' },
        { name: 'Rings', path: '/shop?category=rings' },
        { name: 'Necklaces', path: '/shop?category=necklaces' },
        { name: 'Earrings', path: '/shop?category=earrings' },
        { name: 'Gifts', path: '/gifts' },
    ];

    return (
        <>
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled || isMobileMenuOpen ? 'bg-white/90 dark:bg-dark-900/90 backdrop-blur-md border-b border-black/5 dark:border-white/10' : 'bg-transparent'
                    }`}
            >
                <div className="container mx-auto px-6 h-20 flex items-center justify-between">

                    {/* Mobile Menu Toggle */}
                    <button
                        className="lg:hidden text-dark-900 dark:text-white"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <X /> : <Menu />}
                    </button>

                    {/* Logo */}
                    <Link to="/" className="text-2xl font-serif text-dark-900 dark:text-white tracking-widest relative z-50">
                        LUXE<span className="text-gold-500">GEM</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className="text-sm uppercase tracking-wide text-dark-900/80 dark:text-white/80 hover:text-gold-500 transition-colors"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center space-x-4">
                        <button
                            onClick={toggleTheme}
                            className="text-dark-900/80 dark:text-white/80 hover:text-gold-500 transition-colors"
                            aria-label="Toggle Theme"
                        >
                            {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                        </button>
                        <button className="text-dark-900/80 dark:text-white/80 hover:text-gold-500 transition-colors">
                            <Search className="w-5 h-5" />
                        </button>
                        <Link to="/login" className="text-dark-900/80 dark:text-white/80 hover:text-gold-500 transition-colors hidden sm:block">
                            <User className="w-5 h-5" />
                        </Link>
                        <button
                            className="text-dark-900/80 dark:text-white/80 hover:text-gold-500 transition-colors relative"
                            onClick={() => setIsCartOpen(true)}
                        >
                            <ShoppingBag className="w-5 h-5" />
                            {cartCount > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 bg-gold-500 text-[10px] text-white dark:text-dark-900 font-bold flex items-center justify-center rounded-full">
                                    {cartCount}
                                </span>
                            )}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu Overlay */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="lg:hidden bg-white dark:bg-dark-900 border-t border-black/5 dark:border-white/10 overflow-hidden"
                        >
                            <nav className="flex flex-col p-6 space-y-4">
                                {navLinks.map((link) => (
                                    <Link
                                        key={link.name}
                                        to={link.path}
                                        className="text-lg text-dark-900/80 dark:text-white/80 hover:text-gold-500"
                                        onClick={() => setIsMobileMenuOpen(false)}
                                    >
                                        {link.name}
                                    </Link>
                                ))}
                                <div className="pt-4 border-t border-black/5 dark:border-white/10 flex flex-col gap-4">
                                    <Link to="/login" className="flex items-center gap-2 text-dark-900/80 dark:text-white/80">
                                        <User className="w-5 h-5" /> Account
                                    </Link>
                                    <button
                                        onClick={toggleTheme}
                                        className="flex items-center gap-2 text-dark-900/80 dark:text-white/80"
                                    >
                                        {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
                                        {theme === 'light' ? 'Dark Mode' : 'Light Mode'}
                                    </button>
                                </div>
                            </nav>
                        </motion.div>
                    )}
                </AnimatePresence>
            </header>

            {/* Spacer for fixed header */}
            {/* <div className="h-20" /> */}
        </>
    );
};

export default Navbar;
