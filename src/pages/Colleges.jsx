import React from 'react';
import { MapPin, Phone, Mail, Users, BookOpen, Trophy } from 'lucide-react';
import { motion } from 'framer-motion';

const Colleges = () => {
    const campuses = [
        {
            name: 'Rajaji Nagar',
            address: '27, Bull Temple Rd, Basavanagudi, Bengaluru, Karnataka 560004',
            phone: '+91 80 2662 2726',
            email: 'rajajinagar@basepucollege.edu.in',
            students: '800+',
            courses: ['PCMB', 'PCMC', 'Commerce'],
            features: ['Digital Classrooms', 'Science Labs', 'Library', 'Sports Facilities']
        },
        {
            name: 'Bannerghatta Road',
            address: 'Bannerghatta Road, Bengaluru, Karnataka',
            phone: '+91 80 4260 4600',
            email: 'bannerghatta@basepucollege.edu.in',
            students: '1000+',
            courses: ['PCMB', 'PCMC'],
            features: ['Modern Infrastructure', 'Computer Labs', 'Auditorium', 'Cafeteria']
        },
        {
            name: 'Mysuru',
            address: 'Mysuru Campus, Karnataka',
            phone: '+91 93539 09159',
            email: 'mysuru@basepucollege.edu.in',
            students: '600+',
            courses: ['PCMB', 'PCMC', 'Commerce'],
            features: ['Spacious Campus', 'Sports Ground', 'Library', 'Hostel Facilities']
        },
        {
            name: 'Hubballi',
            address: 'Hubballi Campus, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'hubballi@basepucollege.edu.in',
            students: '500+',
            courses: ['PCMB', 'PCMC'],
            features: ['Well-equipped Labs', 'Digital Library', 'Indoor Sports', 'Transport']
        },
        {
            name: 'Sahakaranagar',
            address: 'Sahakaranagar, Bengaluru, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'sahakaranagar@basepucollege.edu.in',
            students: '700+',
            courses: ['PCMB', 'PCMC', 'Commerce'],
            features: ['Smart Classrooms', 'Science Labs', 'Seminar Halls', 'Playground']
        },
        {
            name: 'Jayanagar 1st Block',
            address: 'Jayanagar 1st Block, Bengaluru, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'jayanagar@basepucollege.edu.in',
            students: '900+',
            courses: ['PCMB', 'PCMC', 'Commerce'],
            features: ['Central Location', 'Modern Facilities', 'Library', 'Sports Complex']
        }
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
                        Our Colleges
                    </motion.h1>
                    <motion.p
                        className="text-xl text-green-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        6 campuses across Bangalore and Mysore, serving 5000+ students
                    </motion.p>
                </div>
            </section>

            {/* Campus Cards */}
            <section className="py-10 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        {campuses.map((campus, index) => (
                            <motion.div
                                key={index}
                                className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden hover:shadow-lg transition-shadow"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                {/* Campus Header */}
                                <div className="bg-gradient-to-r from-primary to-primary-light p-6">
                                    <h2 className="text-2xl font-heading font-bold text-white mb-2">
                                        BASE PU College - {campus.name}
                                    </h2>
                                    <div className="flex items-start gap-2 text-green-100">
                                        <MapPin size={18} className="mt-1 flex-shrink-0" />
                                        <p className="text-sm">{campus.address}</p>
                                    </div>
                                </div>

                                {/* Campus Details */}
                                <div className="p-6">
                                    {/* Stats */}
                                    <div className="grid grid-cols-3 gap-4 mb-6 pb-6 border-b border-slate-100">
                                        <div className="text-center">
                                            <div className="inline-flex items-center justify-center w-10 h-10 bg-green-100 text-primary rounded-full mb-2">
                                                <Users size={20} />
                                            </div>
                                            <div className="text-lg font-bold text-slate-900">{campus.students}</div>
                                            <div className="text-xs text-slate-500">Students</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="inline-flex items-center justify-center w-10 h-10 bg-orange-100 text-secondary rounded-full mb-2">
                                                <BookOpen size={20} />
                                            </div>
                                            <div className="text-lg font-bold text-slate-900">{campus.courses.length}</div>
                                            <div className="text-xs text-slate-500">Streams</div>
                                        </div>
                                        <div className="text-center">
                                            <div className="inline-flex items-center justify-center w-10 h-10 bg-green-100 text-primary rounded-full mb-2">
                                                <Trophy size={20} />
                                            </div>
                                            <div className="text-lg font-bold text-slate-900">A+</div>
                                            <div className="text-xs text-slate-500">Rating</div>
                                        </div>
                                    </div>

                                    {/* Courses */}
                                    <div className="mb-6">
                                        <h3 className="text-sm font-bold text-slate-700 mb-3">Available Streams</h3>
                                        <div className="flex flex-wrap gap-2">
                                            {campus.courses.map((course, idx) => (
                                                <span
                                                    key={idx}
                                                    className="px-3 py-1 bg-green-100 text-primary rounded-full text-sm font-medium"
                                                >
                                                    {course}
                                                </span>
                                            ))}
                                        </div>
                                    </div>

                                    {/* Features */}
                                    <div className="mb-6">
                                        <h3 className="text-sm font-bold text-slate-700 mb-3">Key Features</h3>
                                        <ul className="grid grid-cols-2 gap-2">
                                            {campus.features.map((feature, idx) => (
                                                <li key={idx} className="flex items-center gap-2 text-sm text-slate-600">
                                                    <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                                    {feature}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* Contact */}
                                    <div className="pt-4 border-t border-slate-100 space-y-2">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Phone size={16} className="text-primary" />
                                            <a href={`tel:${campus.phone}`} className="hover:text-primary transition-colors">
                                                {campus.phone}
                                            </a>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Mail size={16} className="text-primary" />
                                            <a href={`mailto:${campus.email}`} className="hover:text-primary transition-colors">
                                                {campus.email}
                                            </a>
                                        </div>
                                    </div>
                                </div>

                                {/* Action Button */}
                                <div className="px-6 pb-6">
                                    <a
                                        href="/admissions"
                                        className="block w-full text-center bg-primary text-white py-3 rounded-lg font-medium hover:bg-primary-dark transition-colors"
                                    >
                                        Apply to {campus.name}
                                    </a>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Our Colleges */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">
                            Why Choose BASE PU Colleges?
                        </h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            All our campuses share the same commitment to excellence
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-6">
                        {[
                            { icon: Users, title: 'Expert Faculty', desc: 'Experienced and dedicated teachers' },
                            { icon: BookOpen, title: 'Modern Curriculum', desc: 'Updated syllabus and teaching methods' },
                            { icon: Trophy, title: 'Proven Results', desc: '48 state ranks in 2025' },
                            { icon: MapPin, title: 'Strategic Locations', desc: 'Easy access across the city' }
                        ].map((item, index) => {
                            const Icon = item.icon;
                            return (
                                <div key={index} className="text-center p-6">
                                    <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 text-primary rounded-full mb-4">
                                        <Icon size={28} />
                                    </div>
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
                                    <p className="text-sm text-slate-600">{item.desc}</p>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-10 bg-primary">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-6">
                        Find Your Perfect Campus
                    </h2>
                    <p className="text-green-100 text-lg mb-8">
                        Visit any of our campuses or contact us for more information
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <a
                            href="/admissions"
                            className="inline-flex items-center justify-center bg-white text-primary px-8 py-3 rounded-lg font-medium hover:bg-green-50 transition-colors"
                        >
                            Apply Now
                        </a>
                        <a
                            href="/contact"
                            className="inline-flex items-center justify-center border-2 border-white text-white px-8 py-3 rounded-lg font-medium hover:bg-white/10 transition-colors"
                        >
                            Contact Us
                        </a>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Colleges;
