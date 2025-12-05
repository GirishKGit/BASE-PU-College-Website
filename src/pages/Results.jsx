import React from 'react';
import { Trophy, Award, Star, TrendingUp } from 'lucide-react';
import { motion } from 'framer-motion';

const Results = () => {
    const toppers2025 = [
        { name: 'Aarav Kumar', rank: 4, percentage: '99.7%', stream: 'PCMB' },
        { name: 'Diya Sharma', rank: 5, percentage: '99.6%', stream: 'PCMC' },
        { name: 'Rohan Patel', rank: 6, percentage: '99.5%', stream: 'PCMB' },
        { name: 'Ananya Reddy', rank: 6, percentage: '99.5%', stream: 'PCMC' },
        { name: 'Arjun Rao', rank: 7, percentage: '99.4%', stream: 'PCMB' },
        { name: 'Priya Nair', rank: 8, percentage: '99.3%', stream: 'PCMC' },
        { name: 'Karthik Iyer', rank: 10, percentage: '99.2%', stream: 'PCMB' },
        { name: 'Sneha Desai', rank: 10, percentage: '99.2%', stream: 'PCMC' },
    ];

    const achievements = [
        { label: 'State Ranks', value: '48', icon: Trophy },
        { label: 'Distinctions (95% & Above)', value: '270+', icon: Star },
        { label: 'Students Scored 90%+', value: '500+', icon: TrendingUp },
        { label: 'Perfect Scores (100/100)', value: '120+', icon: Award },
    ];

    return (
        <div className="flex flex-col w-full">
            {/* Hero Section */}
            <section className="relative bg-gradient-to-r from-primary to-primary-light py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <motion.h1
                        className="text-4xl md:text-5xl font-heading font-bold text-white mb-6"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                    >
                        II PUC Board Results 2025
                    </motion.h1>
                    <motion.p
                        className="text-xl text-green-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Celebrating Excellence: Our students continue to shine
                    </motion.p>
                </div>
            </section>

            {/* Achievements */}
            <section className="py-16 bg-white relative z-20 -mt-10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-xl shadow-xl border border-slate-100 p-8">
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {achievements.map((achievement, index) => (
                                <div key={index} className="text-center">
                                    <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 text-primary rounded-full mb-4">
                                        <achievement.icon size={28} />
                                    </div>
                                    <div className="text-4xl font-bold text-slate-900 mb-2">{achievement.value}</div>
                                    <div className="text-sm text-slate-500 font-medium uppercase tracking-wide">{achievement.label}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Toppers Section */}
            <section className="py-10 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">BASE Toppers 2025</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Congratulations to our outstanding performers in the II PUC Board Exams
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {toppers2025.map((topper, index) => (
                            <motion.div
                                key={index}
                                className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="flex items-center justify-between mb-4">
                                    <div className="w-12 h-12 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                                        {topper.rank}
                                    </div>
                                    <div className="text-xs font-bold text-primary uppercase tracking-wide bg-green-100 px-3 py-1 rounded-full">
                                        {topper.stream}
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{topper.name}</h3>
                                <div className="flex items-center gap-2 text-slate-600">
                                    <Star size={16} className="text-yellow-500 fill-yellow-500" />
                                    <span className="text-2xl font-bold text-primary">{topper.percentage}</span>
                                </div>
                                <p className="text-sm text-slate-500 mt-2">State Rank {topper.rank}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Previous Years */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Year-on-Year Excellence</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Consistent performance across the years
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { year: '2024-25', stateRanks: 48, distinctions: 270 },
                            { year: '2023-24', stateRanks: 42, distinctions: 245 },
                            { year: '2022-23', stateRanks: 38, distinctions: 220 }
                        ].map((yearData, index) => (
                            <div key={index} className="bg-slate-50 rounded-xl p-8 border border-slate-200">
                                <h3 className="text-2xl font-bold text-primary mb-6 text-center">{yearData.year}</h3>
                                <div className="space-y-4">
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-600">State Ranks</span>
                                        <span className="text-2xl font-bold text-slate-900">{yearData.stateRanks}</span>
                                    </div>
                                    <div className="flex justify-between items-center">
                                        <span className="text-slate-600">Distinctions</span>
                                        <span className="text-2xl font-bold text-slate-900">{yearData.distinctions}+</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-10 bg-primary">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                        Be Part of Our Success Story
                    </h2>
                    <p className="text-green-100 text-lg mb-8">
                        Join BASE PU College and achieve your academic dreams
                    </p>
                    <a
                        href="/admissions"
                        className="inline-flex items-center justify-center bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
                    >
                        Apply Now
                    </a>
                </div>
            </section>
        </div>
    );
};

export default Results;
