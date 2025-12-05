import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: 'HOME', path: '/' },
        { name: 'ABOUT US', path: '/about' },
        { name: 'PU COLLEGES', path: '/colleges' },
        { name: 'ADMISSIONS', path: '/admissions' },
        { name: 'RESULTS', path: '/results' },
        { name: 'EVENTS', path: '/events' },
        { name: 'BLOGS', path: '/blogs' },
    ];

    return (
        <div className="flex flex-col w-full sticky top-0 z-50">
            {/* Main Navbar */}
            <nav className="bg-white shadow-md py-2">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-24">
                        {/* Left Logo: BASE CHARITABLE FOUNDATION */}
                        <div className="flex-shrink-0 flex items-center gap-2">
                            <img src="/foundation_logo.png" alt="BASE Charitable Foundation" className="h-20 w-auto object-contain" />
                        </div>

                        {/* Desktop Menu (Centered) */}
                        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-slate-700 hover:text-primary font-bold text-xs lg:text-sm uppercase tracking-wide transition-colors duration-200"
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>

                        {/* Right Logo: BASE PU College */}
                        <div className="flex items-center">
                            <Link to="/" className="flex-shrink-0 flex items-center">
                                <img src="/header_logo.png" alt="BASE PU College" className="h-16 w-auto object-contain" />
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="md:hidden flex items-center">
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                className="text-slate-700 hover:text-primary focus:outline-none"
                            >
                                {isOpen ? <X size={28} /> : <Menu size={28} />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
                        <div className="px-4 pt-2 pb-6 space-y-2">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="block px-3 py-3 text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50 rounded-md"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </nav>
        </div>
    );
};

export default Navbar;
