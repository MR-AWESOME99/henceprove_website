import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Search, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'Courses', path: '/courses' },
        { name: 'Blogs', path: '/blogs' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <nav className="sticky top-0 w-full z-40 bg-white/90 backdrop-blur-md border-b border-[#E5E7EB]">
            <div className="container mx-auto flex justify-between items-center py-4 px-6">
                <Link to="/" className="text-2xl font-bold tracking-tighter text-[#111111] group">
                    Hence<span className="text-[#2563EB] transition-colors group-hover:text-[#1D4ED8]">prove</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-10">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className="text-sm font-medium text-[#111111] hover:text-[#2563EB] relative group transition-colors"
                        >
                            {link.name}
                            <span className="absolute left-0 bottom-[-4px] w-0 h-[2px] bg-[#2563EB] transition-all duration-300 ease-out group-hover:w-full" />
                        </Link>
                    ))}

                    <div className="w-px h-6 bg-[#E5E7EB] mx-2"></div>

                    <button className="text-gray-500 hover:text-[#2563EB] transition-colors">
                        <Search className="w-5 h-5" />
                    </button>

                    <Link to="/account" className="flex items-center gap-2 text-sm font-medium text-[#111111] hover:text-[#2563EB] transition-colors group">
                        <div className="p-1.5 rounded-full bg-[#EFF6FF] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white transition-colors">
                            <User className="w-4 h-4" />
                        </div>
                        Account
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button className="md:hidden text-[#111111]" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-b border-[#E5E7EB] overflow-hidden"
                    >
                        <div className="flex flex-col p-6 gap-6">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    onClick={() => setIsOpen(false)}
                                    className="text-lg font-medium text-[#111111] hover:text-[#2563EB]"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="flex items-center gap-4 pt-4 border-t border-[#E5E7EB]">
                                <Link
                                    to="/account"
                                    onClick={() => setIsOpen(false)}
                                    className="flex items-center gap-2 text-[#111111] font-medium hover:text-[#2563EB]"
                                >
                                    <User className="w-5 h-5" /> Account
                                </Link>
                                <button className="ml-auto text-gray-500 hover:text-[#2563EB]">
                                    <Search className="w-5 h-5" />
                                </button>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
