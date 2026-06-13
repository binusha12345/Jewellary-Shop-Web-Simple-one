import { createContext, useContext, useState, useEffect } from 'react';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState(() => {
        const savedCart = localStorage.getItem('cart');
        return savedCart ? JSON.parse(savedCart) : [];
    });

    const [isCartOpen, setIsCartOpen] = useState(false);

    useEffect(() => {
        localStorage.setItem('cart', JSON.stringify(cart));
    }, [cart]);

    const addToCart = (product, customization = {}) => {
        setCart(prev => {
            const existingItem = prev.find(item =>
                item.id === product.id &&
                JSON.stringify(item.customization) === JSON.stringify(customization)
            );

            if (existingItem) {
                return prev.map(item =>
                    (item.id === product.id && JSON.stringify(item.customization) === JSON.stringify(customization))
                        ? { ...item, quantity: item.quantity + 1 }
                        : item
                );
            }
            return [...prev, { ...product, customization, quantity: 1 }];
        });
        setIsCartOpen(true);
    };

    const removeFromCart = (productId, customization) => {
        setCart(prev => prev.filter(item =>
            !(item.id === productId && JSON.stringify(item.customization) === JSON.stringify(customization))
        ));
    };

    const updateQuantity = (productId, customization, quantity) => {
        if (quantity < 1) {
            removeFromCart(productId, customization);
            return;
        }
        setCart(prev => prev.map(item =>
            (item.id === productId && JSON.stringify(item.customization) === JSON.stringify(customization))
                ? { ...item, quantity }
                : item
        ));
    };

    const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);
    const cartCount = cart.reduce((count, item) => count + item.quantity, 0);

    return (
        <CartContext.Provider value={{
            cart,
            addToCart,
            removeFromCart,
            updateQuantity,
            isCartOpen,
            setIsCartOpen,
            cartTotal,
            cartCount
        }}>
            {children}
        </CartContext.Provider>
    );
};
