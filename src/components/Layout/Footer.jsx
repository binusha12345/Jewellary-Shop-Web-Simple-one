import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-dark-900 border-t border-black/5 dark:border-white/10 pt-20 pb-10 transition-colors duration-300">
            <div className="container mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">

                    {/* Brand */}
                    <div>
                        <Link to="/" className="text-3xl font-serif text-dark-900 dark:text-white tracking-widest block mb-6">
                            LUXE<span className="text-gold-500">GEM</span>
                        </Link>
                        <p className="text-dark-900/60 dark:text-white/60 mb-6 leading-relaxed">
                            Crafting timeless elegance for the modern soul. Our ethically sourced gemstones and premium metals define the new standard of luxury.
                        </p>
                        <div className="flex space-x-4">
                            {[Instagram, Facebook, Twitter].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-full border border-black/10 dark:border-white/20 flex items-center justify-center text-dark-900/60 dark:text-white/60 hover:text-gold-500 hover:border-gold-500 transition-all">
                                    <Icon className="w-5 h-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="text-lg font-serif text-dark-900 dark:text-white mb-6">Shop</h4>
                        <ul className="space-y-4">
                            {['All Collections', 'New Arrivals', 'Best Sellers', 'Engagement Rings', 'Wedding Bands'].map((item) => (
                                <li key={item}>
                                    <Link to="/shop" className="text-dark-900/60 dark:text-white/60 hover:text-gold-500 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-lg font-serif text-dark-900 dark:text-white mb-6">Support</h4>
                        <ul className="space-y-4">
                            {['Contact Us', 'Shipping & Returns', 'Size Guide', 'Care Instructions', 'Warranty'].map((item) => (
                                <li key={item}>
                                    <Link to="#" className="text-dark-900/60 dark:text-white/60 hover:text-gold-500 transition-colors">
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-lg font-serif text-dark-900 dark:text-white mb-6">Contact Us</h4>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3 text-dark-900/60 dark:text-white/60">
                                <MapPin className="w-5 h-5 mt-1 text-gold-500" />
                                <span>123 Luxury Avenue, <br />New York, NY 10001</span>
                            </li>
                            <li className="flex items-center gap-3 text-dark-900/60 dark:text-white/60">
                                <Phone className="w-5 h-5 text-gold-500" />
                                <span>+1 (212) 555-0123</span>
                            </li>
                            <li className="flex items-center gap-3 text-dark-900/60 dark:text-white/60">
                                <Mail className="w-5 h-5 text-gold-500" />
                                <span>concierge@luxegem.com</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-black/5 dark:border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between text-dark-900/40 dark:text-white/40 text-sm">
                    <p>&copy; 2024 LuxeGem Jewelry. All rights reserved.</p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link to="#" className="hover:text-dark-900 dark:hover:text-white">Privacy Policy</Link>
                        <Link to="#" className="hover:text-dark-900 dark:hover:text-white">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
