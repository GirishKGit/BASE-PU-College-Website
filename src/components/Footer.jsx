import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Youtube, Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-secondary-dark text-slate-200 pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">

                    {/* Brand Column */}
                    <div>
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 bg-white/10 border border-white/10 rounded-full flex items-center justify-center text-white font-bold text-xl backdrop-blur">
                                B
                            </div>
                            <div className="flex flex-col">
                                <span className="font-heading font-bold text-xl text-white leading-none">BASE</span>
                                <span className="text-xs text-white/60 font-medium tracking-wider">PU COLLEGE</span>
                            </div>
                        </div>
                        <p className="text-slate-300 mb-6 leading-relaxed">
                            Empowering students with quality education and values for a brighter future. Join us in our journey of excellence.
                        </p>
                        <div className="flex space-x-4">
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Facebook size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Twitter size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Instagram size={20} /></a>
                            <a href="#" className="text-slate-400 hover:text-accent transition-colors"><Youtube size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-6">Quick Links</h3>
                        <ul className="space-y-3">
                            <li><Link to="/about" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link to="/admissions" className="hover:text-accent transition-colors">Admissions</Link></li>
                            <li><Link to="/colleges" className="hover:text-accent transition-colors">Our Colleges</Link></li>
                            <li><Link to="/results" className="hover:text-accent transition-colors">Results</Link></li>
                            <li><Link to="/careers" className="hover:text-accent transition-colors">Careers</Link></li>
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-6">Programs</h3>
                        <ul className="space-y-3">
                            <li><Link to="#" className="hover:text-accent transition-colors">Science (PCMB)</Link></li>
                            <li><Link to="#" className="hover:text-accent transition-colors">Science (PCMC)</Link></li>
                            <li><Link to="#" className="hover:text-accent transition-colors">Commerce</Link></li>
                            <li><Link to="#" className="hover:text-accent transition-colors">Integrated Coaching</Link></li>
                            <li><Link to="#" className="hover:text-accent transition-colors">Summer Camps</Link></li>
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h3 className="text-white font-heading font-semibold text-lg mb-6">Contact Us</h3>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <MapPin size={20} className="text-accent mt-1 flex-shrink-0" />
                                <span>27, Bull Temple Rd, Basavanagudi, Bengaluru, Karnataka 560004</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Phone size={20} className="text-accent flex-shrink-0" />
                                <span>+91 80 2662 2726</span>
                            </li>
                            <li className="flex items-center gap-3">
                                <Mail size={20} className="text-accent flex-shrink-0" />
                                <span>enquiry@basepucollege.edu.in</span>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-slate-400 text-sm">
                        © {new Date().getFullYear()} BASE PU College. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-sm text-slate-400">
                        <Link to="#" className="hover:text-accent transition-colors">Privacy Policy</Link>
                        <Link to="#" className="hover:text-accent transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
