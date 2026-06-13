import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Minus, Plus, Camera, Ruler, ShieldCheck, Truck } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import Button from '../components/UI/Button';

const ProductDetails = () => {
    const { id } = useParams();
    const product = products.find(p => p.id === parseInt(id));
    const { addToCart } = useCart();

    const [selectedMetal, setSelectedMetal] = useState(product?.metal || '18k Gold');
    const [selectedSize, setSelectedSize] = useState('6');
    const [isAROpen, setIsAROpen] = useState(false);
    const [customText, setCustomText] = useState('');

    if (!product) return <div className="pt-32 text-center text-dark-900 dark:text-white">Product not found</div>;

    const metals = ['18k Gold', 'White Gold', 'Rose Gold', 'Platinum'];
    const sizes = ['4', '5', '6', '7', '8', '9'];

    const handleAddToCart = () => {
        addToCart(product, {
            metal: selectedMetal,
            size: selectedSize,
            engraving: customText
        });
    };

    return (
        <div className="pt-32 pb-20 bg-white dark:bg-dark-900 min-h-screen transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">

                    {/* Image Gallery */}
                    <div className="space-y-4">
                        <div className="aspect-square bg-black/5 dark:bg-white/5 rounded-sm overflow-hidden relative">
                            <img
                                src={product.image}
                                alt={product.name}
                                className="w-full h-full object-cover"
                            />
                            <button
                                onClick={() => setIsAROpen(true)}
                                className="absolute bottom-6 right-6 bg-white/10 dark:bg-black/10 backdrop-blur-md border border-black/10 dark:border-white/20 text-dark-900 dark:text-white px-4 py-2 rounded-full flex items-center gap-2 hover:bg-black/20 dark:hover:bg-white/20 transition-all font-medium"
                            >
                                <Camera size={18} /> Try On (AR)
                            </button>
                        </div>
                        <div className="grid grid-cols-4 gap-4">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="aspect-square bg-black/5 dark:bg-white/5 rounded-sm overflow-hidden cursor-pointer hover:ring-1 ring-gold-500 transition-all">
                                    <img src={product.image} alt="" className="w-full h-full object-cover opacity-60 hover:opacity-100" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Product Info */}
                    <div>
                        <div className="flex items-center gap-4 mb-4">
                            <span className="text-gold-600 dark:text-gold-500 uppercase tracking-widest text-xs font-bold">{product.category}</span>
                            <div className="flex items-center gap-1 text-gold-600 dark:text-gold-500 text-sm">
                                <Star size={14} fill="currentColor" />
                                <span>{product.rating}</span>
                                <span className="text-dark-900/40 dark:text-white/40">({product.reviews} reviews)</span>
                            </div>
                        </div>

                        <h1 className="text-4xl md:text-5xl font-serif text-dark-900 dark:text-white mb-6">{product.name}</h1>
                        <p className="text-3xl text-dark-900 dark:text-white mb-8">${product.price.toLocaleString()}</p>

                        <p className="text-dark-900/60 dark:text-white/60 mb-8 leading-relaxed">
                            Handcrafted with precision and care, this piece embodies elegance and sophistication.
                            Featuring certified gemstones and ethically sourced metals.
                        </p>

                        <div className="space-y-8 border-t border-black/5 dark:border-white/10 pt-8">
                            {/* Customization */}
                            <div>
                                <label className="text-sm text-dark-900/60 dark:text-white/60 mb-3 block">Select Metal</label>
                                <div className="flex flex-wrap gap-3">
                                    {metals.map(metal => (
                                        <button
                                            key={metal}
                                            onClick={() => setSelectedMetal(metal)}
                                            className={`px-4 py-2 border rounded-sm text-sm transition-all ${selectedMetal === metal
                                                ? 'border-gold-500 text-gold-600 dark:text-gold-500 bg-gold-500/10'
                                                : 'border-black/10 dark:border-white/20 text-dark-900/60 dark:text-white/60 hover:border-black/20 dark:hover:border-white/40'
                                                }`}
                                        >
                                            {metal}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <label className="text-sm text-dark-900/60 dark:text-white/60">Select Size</label>
                                    <button className="text-xs text-gold-600 dark:text-gold-500 flex items-center gap-1 hover:underline">
                                        <Ruler size={12} /> Size Guide
                                    </button>
                                </div>
                                <div className="flex flex-wrap gap-3">
                                    {sizes.map(size => (
                                        <button
                                            key={size}
                                            onClick={() => setSelectedSize(size)}
                                            className={`w-12 h-10 border rounded-sm text-sm flex items-center justify-center transition-all ${selectedSize === size
                                                ? 'border-gold-500 text-gold-600 dark:text-gold-500 bg-gold-500/10'
                                                : 'border-black/10 dark:border-white/20 text-dark-900/60 dark:text-white/60 hover:border-black/20 dark:hover:border-white/40'
                                                }`}
                                        >
                                            {size}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <label className="text-sm text-dark-900/60 dark:text-white/60 mb-3 block">Engraving (Optional)</label>
                                <input
                                    type="text"
                                    placeholder="Enter text (max 10 chars)"
                                    maxLength={10}
                                    value={customText}
                                    onChange={(e) => setCustomText(e.target.value)}
                                    className="w-full bg-black/5 dark:bg-white/5 border border-black/10 dark:border-white/10 rounded-sm px-4 py-3 text-dark-900 dark:text-white placeholder-dark-900/20 dark:placeholder-white/20 focus:outline-none focus:border-gold-500 transition-colors"
                                />
                            </div>

                            <div className="pt-6">
                                <Button size="lg" className="w-full mb-4" onClick={handleAddToCart}>
                                    Add to Cart - ${(product.price).toLocaleString()}
                                </Button>
                                <div className="flex items-center justify-center gap-6 text-xs text-dark-900/40 dark:text-white/40">
                                    <span className="flex items-center gap-2"><Truck size={14} /> Free Shipping</span>
                                    <span className="flex items-center gap-2"><ShieldCheck size={14} /> Lifetime Warranty</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* AR Modal Placeholder */}
            <AnimatePresence>
                {isAROpen && (
                    <div className="fixed inset-0 z-[60] flex items-center justify-center p-6">
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsAROpen(false)}
                            className="absolute inset-0 bg-dark-900/90 backdrop-blur-sm"
                        />
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="bg-white dark:bg-dark-800 border border-black/5 dark:border-white/10 p-6 rounded-lg w-full max-w-lg relative z-10 text-center"
                        >
                            <h3 className="text-xl font-serif text-dark-900 dark:text-white mb-4">Virtually Try On</h3>
                            <div className="aspect-[3/4] bg-black rounded-lg mb-6 relative overflow-hidden flex items-center justify-center">
                                <p className="text-white/40">Camera Feed Placeholder</p>
                                <div className="absolute inset-0 border-2 border-dashed border-gold-500/30 m-8 rounded-lg flex items-center justify-center">
                                    <span className="bg-dark-900/80 px-3 py-1 text-xs text-gold-500 rounded-full">Align Hand Here</span>
                                </div>
                            </div>
                            <p className="text-dark-900/60 dark:text-white/60 text-sm mb-6">
                                Our AI technology analyzes your hand shape to render the ring in real-time.
                                <br /><span className="text-xs opacity-50">(This is a simulated demo)</span>
                            </p>
                            <Button onClick={() => setIsAROpen(false)}>Close Camera</Button>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default ProductDetails;
