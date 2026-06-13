import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Button from '../components/UI/Button';
import { ArrowRight, Star, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hotspot = ({ x, y, product }) => (
    <div
        className="absolute z-10 group"
        style={{ left: `${x}%`, top: `${y}%` }}
    >
        <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-6 h-6 bg-white rounded-full flex items-center justify-center cursor-pointer shadow-lg"
        >
            <div className="w-2 h-2 bg-gold-500 rounded-full" />
        </motion.div>

        {/* Tooltip */}
        <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-4 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-48">
            <div className="bg-white dark:bg-dark-800 p-4 rounded-sm shadow-2xl border border-black/5 dark:border-white/10 text-center">
                <div className="aspect-square bg-black/5 dark:bg-white/5 mb-3 rounded-sm overflow-hidden">
                    <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
                <h4 className="text-sm font-serif text-dark-900 dark:text-white mb-1">{product.name}</h4>
                <p className="text-gold-600 dark:text-gold-500 text-xs font-bold">${product.price}</p>
                <div className="mt-3 text-[10px] uppercase tracking-widest text-dark-900/40 dark:text-white/40 border-t border-black/5 dark:border-white/5 pt-2">
                    Click to View
                </div>
            </div>
            {/* Arrow */}
            <div className="w-3 h-3 bg-white dark:bg-dark-800 border-r border-b border-black/5 dark:border-white/10 rotate-45 absolute -bottom-1.5 left-1/2 -translate-x-1/2" />
        </div>

        <Link to={`/product/${product.id}`} className="absolute inset-0 z-20" />
    </div>
);

const VirtualShowroom = () => {
    return (
        <section className="py-24 bg-white dark:bg-dark-900 overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-16 items-center">
                    <div className="lg:col-span-1">
                        <h2 className="text-gold-600 dark:text-gold-500 tracking-[0.2em] mb-4 uppercase text-sm font-semibold">Interactive Experience</h2>
                        <h2 className="text-4xl md:text-5xl font-serif text-dark-900 dark:text-white mb-6">Virtual Showroom</h2>
                        <p className="text-dark-900/60 dark:text-white/60 mb-8 leading-relaxed">
                            Explore our curated collection in a life-like setting.
                            Hover over the highlights to discover the details of each masterwork.
                        </p>
                        <Link to="/shop">
                            <Button variant="outline">Explore All Masterpieces</Button>
                        </Link>
                    </div>

                    <div className="lg:col-span-2 relative aspect-[16/9] rounded-sm overflow-hidden shadow-2xl group">
                        <img
                            src="https://images.unsplash.com/photo-1549439602-43ebca2327af?q=80&w=2670&auto=format&fit=crop"
                            alt="Virtual Showroom"
                            className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100"
                        />
                        <div className="absolute inset-0 bg-dark-900/10 group-hover:bg-transparent transition-colors duration-1000" />

                        {/* Hotspots */}
                        <Hotspot
                            x={25}
                            y={45}
                            product={{ id: 1, name: "Eternal Gold Ring", price: 1250, image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1935&auto=format&fit=crop" }}
                        />
                        <Hotspot
                            x={65}
                            y={35}
                            product={{ id: 2, name: "Sapphire Drop Necklace", price: 2800, image: "https://images.unsplash.com/photo-1611085583191-a3b1a308c021?q=80&w=2070&auto=format&fit=crop" }}
                        />
                        <Hotspot
                            x={45}
                            y={65}
                            product={{ id: 3, name: "Rose Gold Band", price: 950, image: "https://images.unsplash.com/photo-1603561596112-0a132b757442?q=80&w=2069&auto=format&fit=crop" }}
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};


const Hero = () => {
    return (
        <section className="relative h-screen w-full overflow-hidden">
            {/* Background Image/Video Placeholder */}
            <div className="absolute inset-0 bg-white dark:bg-dark-900 transition-colors duration-300">
                <div
                    className="absolute inset-0 opacity-40 bg-cover bg-center"
                    style={{
                        backgroundImage: "url('https://images.unsplash.com/photo-1515562141207-7a88fb0521ed?q=80&w=2070&auto=format&fit=crop')"
                    }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-white dark:from-dark-900 via-white/40 dark:via-dark-900/40 to-transparent" />
            </div>

            <div className="relative h-full container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="max-w-3xl"
                >
                    <h2 className="text-gold-600 dark:text-gold-500 tracking-[0.2em] mb-4 uppercase text-sm font-semibold">Exquisite Craftsmanship</h2>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-dark-900 dark:text-white leading-tight mb-8">
                        Timeless <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-400 via-gold-600 to-gold-400 dark:from-gold-200 dark:via-gold-500 dark:to-gold-200">Elegance</span>
                    </h1>
                    <p className="text-dark-900/80 dark:text-white/80 text-lg md:text-xl max-w-xl mb-10 leading-relaxed">
                        Discover our curated collection of ethically sourced hand-finished jewelry.
                        Designed for those who appreciate the finer things in life.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link to="/shop">
                            <Button size="lg" className="w-full sm:w-auto">Explore Collection</Button>
                        </Link>
                        <Link to="/shop?category=new">
                            <Button variant="outline" size="lg" className="w-full sm:w-auto">View New Arrivals</Button>
                        </Link>
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, scale: 0.8, x: 50 }}
                    animate={{ opacity: 1, scale: 1, x: 0 }}
                    transition={{ duration: 1.2, delay: 0.4 }}
                    className="relative hidden lg:block"
                >
                    {/* Blue Shadow Glow Underlying */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-blue-500/20 blur-[100px] rounded-full pointer-events-none" />

                    <motion.div
                        animate={{
                            y: [0, -20, 0],
                            rotate: [0, 2, 0]
                        }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="relative z-10"
                    >
                        <img
                            src="/hero_3d_ring.png"
                            alt="Luxury 3D Ring"
                            className="w-full max-w-xl mx-auto drop-shadow-[0_0_35px_rgba(59,130,246,0.3)] filter contrast-[1.05] saturate-[1.1]"
                        />
                    </motion.div>
                </motion.div>
            </div>

            <div className="absolute bottom-10 right-10 hidden lg:block">
                <div className="flex items-center gap-4 text-dark-900/60 dark:text-white/60">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-900 bg-gray-500 overflow-hidden">
                                <img src={`https://i.pravatar.cc/100?img=${i}`} alt="user" className="w-full h-full object-cover" />
                            </div>
                        ))}
                    </div>
                    <div className="text-sm">
                        <div className="flex text-gold-600 dark:text-gold-500"><Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /> <Star size={14} fill="currentColor" /></div>
                        <p>Trusted by 10k+ Customers</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

const CategoryCard = ({ title, image, link }) => (
    <Link to={link} className="group relative h-[400px] overflow-hidden rounded-sm cursor-pointer block">
        <div
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
            style={{ backgroundImage: `url('${image}')` }}
        />
        <div className="absolute inset-0 bg-dark-900/20 group-hover:bg-dark-900/40 transition-colors" />
        <div className="absolute bottom-0 left-0 right-0 p-8">
            <h3 className="text-2xl font-serif text-white mb-2">{title}</h3>
            <div className="flex items-center text-white/0 group-hover:text-white transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                <span className="uppercase tracking-widest text-sm font-medium mr-2">Shop Now</span>
                <ArrowRight size={16} />
            </div>
        </div>
    </Link>
);

const Home = () => {
    return (
        <div className="bg-white dark:bg-dark-900 transition-colors duration-300">
            <Hero />

            {/* Featured Categories */}
            <section className="py-24 container mx-auto px-6">
                <div className="flex justify-between items-end mb-12">
                    <div>
                        <h2 className="text-3xl md:text-4xl font-serif text-dark-900 dark:text-white mb-2">Shop by Category</h2>
                        <p className="text-dark-900/60 dark:text-white/60">Find the perfect piece for any occasion</p>
                    </div>
                    <Link to="/shop" className="text-gold-500 hover:text-gold-400 flex items-center gap-2">
                        View All <ArrowRight size={16} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    <CategoryCard
                        title="Rings"
                        image="https://images.unsplash.com/photo-1602173574767-37ac01994b2a?q=80&w=1935&auto=format&fit=crop"
                        link="/shop?category=rings"
                    />
                    <CategoryCard
                        title="Necklaces"
                        image="https://images.unsplash.com/photo-1620960308402-4947dc1816c2?q=80&w=1920&auto=format&fit=crop"
                        link="/shop?category=necklaces"
                    />
                    <CategoryCard
                        title="Earrings"
                        image="https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?q=80&w=2070&auto=format&fit=crop"
                        link="/shop?category=earrings"
                    />
                </div>
            </section>

            <VirtualShowroom />

            {/* Trust Signals */}
            <section className="py-20 bg-black/[0.02] dark:bg-white/5 border-y border-black/5 dark:border-white/5">
                <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12 text-center">
                    {[
                        { title: "Certified Authentic", desc: "Every piece comes with a certificate of authenticity." },
                        { title: "Lifetime Warranty", desc: "We stand by the quality of our craftsmanship forever." },
                        { title: "Secure Shipping", desc: "Insured, tracked, and secure delivery to your doorstep." }
                    ].map((item, i) => (
                        <div key={i}>
                            <h3 className="text-xl font-serif text-gold-600 dark:text-gold-500 mb-4">{item.title}</h3>
                            <p className="text-dark-900/60 dark:text-white/60 leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
