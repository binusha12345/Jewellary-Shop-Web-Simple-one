import { motion } from 'framer-motion';
import { Gift, Heart, Sparkles, Clock, ArrowRight } from 'lucide-react';
import { products } from '../data/products';
import { Link } from 'react-router-dom';
import Button from '../components/UI/Button';

const GiftCategory = ({ title, icon: Icon, desc, image, link }) => (
    <motion.div
        whileHover={{ y: -10 }}
        className="group bg-white dark:bg-dark-800 border border-black/5 dark:border-white/10 rounded-sm overflow-hidden flex flex-col h-full transition-all duration-300"
    >
        <div className="relative aspect-[4/5] overflow-hidden">
            <img src={image} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
            <div className="absolute inset-0 bg-dark-900/10 group-hover:bg-dark-900/30 transition-colors" />
        </div>
        <div className="p-8 flex-grow flex flex-col">
            <div className="flex items-center gap-3 mb-4 text-gold-600 dark:text-gold-500">
                <Icon size={20} />
                <span className="uppercase tracking-widest text-xs font-bold">{title}</span>
            </div>
            <h3 className="text-2xl font-serif text-dark-900 dark:text-white mb-4">{desc}</h3>
            <div className="mt-auto">
                <Link to={link}>
                    <Button variant="outline" className="w-full">Explore {title}</Button>
                </Link>
            </div>
        </div>
    </motion.div>
);

const Gifts = () => {
    // Just pick some "gift-ready" products
    const featuredGifts = products.slice(0, 3);

    return (
        <div className="pt-32 pb-20 bg-white dark:bg-dark-900 transition-colors duration-300">
            <div className="container mx-auto px-6">
                {/* Hero section for Gifts */}
                <div className="max-w-4xl mx-auto text-center mb-20">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h1 className="text-5xl md:text-6xl font-serif text-dark-900 dark:text-white mb-6">
                            The Art of <span className="text-gold-500 italic">Giving</span>
                        </h1>
                        <p className="text-lg text-dark-900/60 dark:text-white/60 leading-relaxed mb-10">
                            Discover the perfect expression of love, gratitude, and celebration.
                            Our curated gift guide features our most cherished pieces, beautifully packaged for your most special moments.
                        </p>
                    </motion.div>
                </div>

                {/* Gift Categories */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-24">
                    <GiftCategory
                        title="Anniversary"
                        icon={Heart}
                        desc="Celebrate your love story with timeless diamonds."
                        image="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1935&auto=format&fit=crop"
                        link="/shop?category=rings"
                    />
                    <GiftCategory
                        title="Birthdays"
                        icon={Sparkles}
                        desc="Brighten their day with personalized birthstone pieces."
                        image="https://images.unsplash.com/photo-1620960308402-4947dc1816c2?q=80&w=1920&auto=format&fit=crop"
                        link="/shop?category=necklaces"
                    />
                    <GiftCategory
                        title="Last Minute"
                        icon={Clock}
                        desc="Ready-to-ship essentials that never fail to impress."
                        image="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=2070&auto=format&fit=crop"
                        link="/shop?category=earrings"
                    />
                </div>

                {/* Featured Products for Gifts */}
                <section>
                    <div className="flex justify-between items-end mb-12">
                        <div>
                            <h2 className="text-3xl font-serif text-dark-900 dark:text-white">Most Loved Gifts</h2>
                            <p className="text-dark-900/60 dark:text-white/60">Selected by our experts for every budget</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {featuredGifts.map(product => (
                            <Link to={`/product/${product.id}`} key={product.id} className="group cursor-pointer">
                                <div className="aspect-square bg-black/5 dark:bg-white/5 rounded-sm overflow-hidden mb-4 relative">
                                    <img src={product.image} alt={product.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                                    <div className="absolute top-4 right-4 bg-white dark:bg-dark-900 px-3 py-1 text-xs font-bold uppercase tracking-widest text-gold-600 dark:text-gold-500 rounded-full shadow-sm">
                                        Gift Wrapped
                                    </div>
                                </div>
                                <h3 className="text-xl font-serif text-dark-900 dark:text-white mb-1 group-hover:text-gold-600 transition-colors uppercase tracking-tight">{product.name}</h3>
                                <p className="text-gold-600 dark:text-gold-500 font-medium">${product.price.toLocaleString()}</p>
                            </Link>
                        ))}
                    </div>
                </section>

                {/* Concierge Section */}
                <div className="mt-32 p-12 bg-gold-500/5 dark:bg-gold-500/10 border border-gold-500/20 rounded-sm text-center">
                    <h2 className="text-3xl font-serif text-dark-900 dark:text-white mb-4">Need personalized assistance?</h2>
                    <p className="text-dark-900/60 dark:text-white/60 mb-8 max-w-2xl mx-auto">
                        Our gift concierge is available to help you find the perfect piece or create something entirely unique.
                    </p>
                    <Button>Speak with an Expert</Button>
                </div>
            </div>
        </div>
    );
};

export default Gifts;
