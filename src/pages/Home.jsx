import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Trophy, Calendar, MapPin, Play, MessageCircle } from 'lucide-react';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const Home = () => {
    return (
        <div className="flex flex-col w-full bg-white">
            {/* Hero Section - Split Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px] bg-white relative overflow-hidden p-6 gap-6">
                {/* Background Pattern (Subtle) */}
                <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(#0F766E_1px,transparent_1px)] [background-size:20px_20px]"></div>

                {/* Left Panel: Results Showcase */}
                <div className="flex flex-col justify-start relative z-10">
                    <div className="flex flex-col items-center">
                        {/* Full Results Banner Image */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            className="w-full bg-white rounded-2xl shadow-2xl border border-slate-100 relative overflow-hidden"
                        >
                            <img
                                src="/final_results_banner.png"
                                alt="BASE Sahakaranagar II PUC Board Results 2025"
                                className="w-full h-auto"
                            />
                        </motion.div>

                        {/* Prominent Text */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="text-center mt-8"
                        >
                            <h3 className="text-2xl md:text-3xl font-heading font-bold text-slate-800 leading-tight">
                                48 State Ranks in 2025. <br />
                                <span className="text-primary">Your Child Could Be Next.</span>
                            </h3>
                        </motion.div>


                    </div>
                </div>

                {/* Right Panel: Locations Map */}
                <div className="flex items-start justify-center relative z-10 h-full">
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="w-full h-full bg-[#F0FDFA] rounded-2xl shadow-2xl border border-slate-100 relative overflow-hidden"
                    >
                        {/* Map Background (Abstract) */}
                        <div className="absolute inset-0 opacity-10 bg-[url('https://upload.wikimedia.org/wikipedia/commons/thumb/e/ec/World_map_blank_without_borders.svg/2000px-World_map_blank_without_borders.svg.png')] bg-cover bg-center"></div>

                        <div className="relative w-full h-full">
                            {/* Center Logo */}
                            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20 text-center">
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 260, damping: 20 }}
                                    className="w-20 h-20 md:w-24 md:h-24 bg-white rounded-full shadow-xl flex items-center justify-center border-4 border-white mb-2 overflow-hidden animate-pulse"
                                >
                                    <img src="/header_logo.png" alt="BASE Logo" className="w-full h-full object-contain p-2" />
                                </motion.div>
                            </div>

                            {/* Location Nodes */}
                            {[
                                { name: 'Magadi Road', x: '15%', y: '25%' },
                                { name: 'Rajajinagar', x: '40%', y: '20%' },
                                { name: 'Mysuru', x: '80%', y: '30%' },
                                { name: 'Bannerghatta Road', x: '75%', y: '60%' },
                                { name: 'Hubballi', x: '20%', y: '65%' },
                                { name: 'Jayanagar 1st Block', x: '85%', y: '75%' },
                                { name: 'Electronic City', x: '25%', y: '80%' },
                                { name: 'Sahakaranagar', x: '55%', y: '85%' },
                            ].map((loc, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, scale: 0 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: i * 0.1 }}
                                    className="absolute flex flex-col items-center group cursor-pointer z-10"
                                    style={{ left: loc.x, top: loc.y }}
                                >
                                    <div className="w-3 h-3 bg-white rounded-full shadow-md border-2 border-primary ring-4 ring-primary/10 group-hover:scale-150 transition-transform duration-300"></div>
                                    <span className="mt-2 text-[10px] font-bold text-slate-600 bg-white/90 px-2 py-0.5 rounded-full shadow-sm backdrop-blur-sm border border-slate-100 group-hover:text-primary transition-colors whitespace-nowrap">
                                        {loc.name.split(' ')[0]}
                                    </span>
                                </motion.div>
                            ))}

                            {/* Connecting Lines (Decorative) */}
                            <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-30">
                                <circle cx="50%" cy="50%" r="25%" fill="none" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="6 6" className="animate-spin-slow" />
                                <circle cx="50%" cy="50%" r="40%" fill="none" stroke="#0F766E" strokeWidth="1" strokeDasharray="4 4" />
                            </svg>
                        </div>
                    </motion.div>
                </div>
            </div>



            {/* Floating Action Button */}
            <div className="fixed bottom-6 right-6 z-50">
                <button className="bg-accent hover:bg-accent-dark text-white px-6 py-3 rounded-full shadow-lg flex items-center gap-2 font-bold transition-transform hover:scale-105 hover:shadow-xl">
                    <MessageCircle size={20} />
                    Message
                </button>
            </div>
        </div>
    );
};

export default Home;
