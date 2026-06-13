import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Filter, ChevronDown, Check } from 'lucide-react';
import { products } from '../data/products';
import Button from '../components/UI/Button';

const Shop = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const [isFilterOpen, setIsFilterOpen] = useState(false);
    const currentCategory = searchParams.get('category') || 'all';

    const categories = ['all', 'rings', 'necklaces', 'earrings', 'bracelets'];
    const metals = ['all', '18k Gold', 'White Gold', 'Rose Gold', 'Platinum', 'Silver'];

    const filteredProducts = products.filter(product => {
        const categoryMatch = currentCategory === 'all' || product.category === currentCategory;
        // Add more filters here
        return categoryMatch;
    });

    return (
        <div className="pt-24 pb-20 min-h-screen bg-white dark:bg-dark-900 transition-colors duration-300">
            <div className="container mx-auto px-6">

                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl font-serif text-dark-900 dark:text-white mb-2 capitalize">
                            {currentCategory === 'all' ? 'All Collections' : currentCategory}
                        </h1>
                        <p className="text-dark-900/60 dark:text-white/60">Showing {filteredProducts.length} exquisite pieces</p>
                    </div>

                    <div className="flex gap-4">
                        <Button
                            variant="outline"
                            className="flex items-center gap-2"
                            onClick={() => setIsFilterOpen(!isFilterOpen)}
                        >
                            <Filter size={16} /> Filters
                        </Button>
                        <div className="relative group">
                            <Button variant="outline" className="flex items-center gap-2">
                                Sort By <ChevronDown size={16} />
                            </Button>
                            {/* Sort Dropdown would go here */}
                        </div>
                    </div>
                </div>

                <div className="flex gap-12">
                    {/* Sidebar Filters (Desktop) */}
                    <aside className={`w-64 flex-shrink-0 hidden lg:block`}>
                        <div className="space-y-8 sticky top-32">
                            <div>
                                <h3 className="text-lg font-serif text-dark-900 dark:text-white mb-4">Category</h3>
                                <ul className="space-y-2">
                                    {categories.map(cat => (
                                        <li key={cat}>
                                            <button
                                                onClick={() => setSearchParams({ category: cat })}
                                                className={`text-sm capitalize transition-colors ${currentCategory === cat ? 'text-gold-600 dark:text-gold-500 font-medium' : 'text-dark-900/60 dark:text-white/60 hover:text-dark-900 dark:hover:text-white'
                                                    }`}
                                            >
                                                {cat}
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            </div>

                            <div>
                                <h3 className="text-lg font-serif text-dark-900 dark:text-white mb-4">Metal</h3>
                                <ul className="space-y-2">
                                    {metals.map(metal => (
                                        <li key={metal} className="flex items-center gap-3 group cursor-pointer">
                                            <div className="w-4 h-4 rounded-sm border border-black/10 dark:border-white/20 group-hover:border-gold-500" />
                                            <span className="text-sm text-dark-900/60 dark:text-white/60 group-hover:text-dark-900 dark:group-hover:text-white transition-colors">{metal}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    </aside>

                    {/* Product Grid */}
                    <div className="flex-1">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                            {filteredProducts.map(product => (
                                <Link to={`/product/${product.id}`} key={product.id} className="group">
                                    <div className="relative aspect-square overflow-hidden bg-black/5 dark:bg-white/5 mb-4 rounded-sm">
                                        <img
                                            src={product.image}
                                            alt={product.name}
                                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                        />
                                        <div className="absolute inset-0 bg-dark-900/0 group-hover:bg-dark-900/20 transition-colors" />

                                        {/* Quick Add Button */}
                                        <button className="absolute bottom-4 left-4 right-4 bg-dark-900 dark:bg-white text-white dark:text-dark-900 py-3 font-medium translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                                            View Details
                                        </button>
                                    </div>
                                    <h3 className="text-lg font-serif text-dark-900 dark:text-white mb-1 group-hover:text-gold-600 dark:group-hover:text-gold-500 transition-colors">{product.name}</h3>
                                    <p className="text-gold-600 dark:text-gold-500 font-medium">${product.price.toLocaleString()}</p>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Shop;
