import { useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, X, ArrowRight, Lock } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import Button from './Button';
import { Link } from 'react-router-dom';

const CartDrawer = () => {
    const { cart, removeFromCart, updateQuantity, isCartOpen, setIsCartOpen, cartTotal } = useCart();

    return (
        <AnimatePresence>
            {isCartOpen && (
                <div className="fixed inset-0 z-[60] flex justify-end">
                    {/* Backdrop */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setIsCartOpen(false)}
                        className="absolute inset-0 bg-dark-900/60 dark:bg-dark-900/80 backdrop-blur-sm"
                    />

                    {/* Drawer */}
                    <motion.div
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                        className="relative w-full max-w-md bg-white dark:bg-dark-800 h-full shadow-2xl flex flex-col border-l border-black/5 dark:border-white/10"
                    >
                        <div className="p-6 flex items-center justify-between border-b border-black/5 dark:border-white/10">
                            <h2 className="text-xl font-serif text-dark-900 dark:text-white">Your Bag ({cart.length})</h2>
                            <button onClick={() => setIsCartOpen(false)} className="text-dark-900/60 dark:text-white/60 hover:text-dark-900 dark:hover:text-white">
                                <X size={24} />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6 space-y-6">
                            {cart.length === 0 ? (
                                <div className="text-center py-12">
                                    <p className="text-dark-900/40 dark:text-white/40 mb-4">Your bag is empty.</p>
                                    <Button onClick={() => setIsCartOpen(false)}>Start Shopping</Button>
                                </div>
                            ) : (
                                cart.map((item, idx) => (
                                    <div key={`${item.id}-${idx}`} className="flex gap-4">
                                        <div className="w-20 h-20 bg-black/5 dark:bg-white/5 rounded-sm overflow-hidden flex-shrink-0">
                                            <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                        </div>
                                        <div className="flex-1">
                                            <div className="flex justify-between items-start mb-1">
                                                <h3 className="text-dark-900 dark:text-white font-serif">{item.name}</h3>
                                                <button
                                                    onClick={() => removeFromCart(item.id, item.customization)}
                                                    className="text-dark-900/40 dark:text-white/40 hover:text-red-400"
                                                >
                                                    <X size={16} />
                                                </button>
                                            </div>
                                            <p className="text-sm text-dark-900/60 dark:text-white/60 mb-2">
                                                {item.customization.metal}, Size {item.customization.size}
                                            </p>
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center border border-black/10 dark:border-white/20 rounded-sm">
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.customization, item.quantity - 1)}
                                                        className="p-1 text-dark-900/60 dark:text-white/60 hover:text-dark-900 dark:hover:text-white"
                                                    >
                                                        <Minus size={14} />
                                                    </button>
                                                    <span className="w-8 text-center text-sm text-dark-900 dark:text-white">{item.quantity}</span>
                                                    <button
                                                        onClick={() => updateQuantity(item.id, item.customization, item.quantity + 1)}
                                                        className="p-1 text-dark-900/60 dark:text-white/60 hover:text-dark-900 dark:hover:text-white"
                                                    >
                                                        <Plus size={14} />
                                                    </button>
                                                </div>
                                                <p className="text-gold-600 dark:text-gold-500 font-medium">${(item.price * item.quantity).toLocaleString()}</p>
                                            </div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>

                        {cart.length > 0 && (
                            <div className="p-6 border-t border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-dark-900/50">
                                <div className="flex justify-between items-center mb-4">
                                    <span className="text-dark-900/60 dark:text-white/60">Subtotal</span>
                                    <span className="text-xl text-dark-900 dark:text-white font-serif">${cartTotal.toLocaleString()}</span>
                                </div>
                                <p className="text-xs text-dark-900/40 dark:text-white/40 mb-6 text-center">Shipping & taxes calculated at checkout</p>
                                <Link to="/checkout" onClick={() => setIsCartOpen(false)}>
                                    <Button className="w-full flex items-center justify-center gap-2">
                                        Checkout <ArrowRight size={16} />
                                    </Button>
                                </Link>
                                <div className="flex justify-center mt-4 gap-2 text-dark-900/20 dark:text-white/20">
                                    <Lock size={12} /> <span className="text-xs">Secure Checkout</span>
                                </div>
                            </div>
                        )}
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
};

export default CartDrawer;
