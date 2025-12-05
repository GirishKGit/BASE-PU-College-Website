import React from 'react';
import { Users, Target, Award, BookOpen, Heart, Lightbulb } from 'lucide-react';
import { motion } from 'framer-motion';

const About = () => {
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
                        About BASE PU College
                    </motion.h1>
                    <motion.p
                        className="text-xl text-green-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Empowering students for over 28 years with quality education and values
                    </motion.p>
                </div>
            </section>

            {/* Our Story */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-6">Our Story</h2>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                BASE PU College is set up by BASE CHARITABLE FOUNDATION. BCF is an associate trust of BASE Educational Services, which has a successful track record of educating students for past 28 years.
                            </p>
                            <p className="text-slate-600 leading-relaxed mb-4">
                                BCF was set-up in the year 2016 to impart quality education in science at pre-university level. It has set-up 3 colleges in Bangalore and Mysore with excellent Physical and Academic infrastructure.
                            </p>
                            <p className="text-slate-600 leading-relaxed">
                                We nurture minds to effect true learning through our philosophy: <strong>"Enable the question, Facilitate the answer and Sustain the curiosity"</strong> which captures the essence of the BASE Way.
                            </p>
                        </div>
                        <div className="relative h-96 rounded-xl overflow-hidden shadow-lg">
                            <img
                                src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                alt="Students in classroom"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-10 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100">
                            <div className="w-16 h-16 bg-orange-100 text-secondary rounded-full flex items-center justify-center mb-6">
                                <Target size={32} />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">Our Mission</h3>
                            <p className="text-slate-600 leading-relaxed">
                                To provide a nurturing environment that fosters curiosity, critical thinking, and academic excellence. We aim to develop well-rounded individuals who are prepared to face the challenges of tomorrow with confidence and integrity.
                            </p>
                        </div>
                        <div className="bg-white p-10 rounded-xl shadow-sm border border-slate-100">
                            <div className="w-16 h-16 bg-green-100 text-primary rounded-full flex items-center justify-center mb-6">
                                <Lightbulb size={32} />
                            </div>
                            <h3 className="text-2xl font-heading font-bold text-slate-900 mb-4">Our Vision</h3>
                            <p className="text-slate-600 leading-relaxed">
                                To be recognized as a leading educational institution that transforms lives through innovative teaching methods, state-of-the-art facilities, and a commitment to holistic development of every student.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Our Values */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Our Core Values</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            The principles that guide everything we do at BASE PU College
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                icon: Award,
                                title: 'Excellence',
                                description: 'We strive for excellence in academics, sports, and all extracurricular activities.'
                            },
                            {
                                icon: Heart,
                                title: 'Integrity',
                                description: 'We uphold the highest standards of honesty, ethics, and moral values.'
                            },
                            {
                                icon: Users,
                                title: 'Community',
                                description: 'We foster a strong sense of community and collaboration among students and staff.'
                            },
                            {
                                icon: BookOpen,
                                title: 'Innovation',
                                description: 'We encourage creative thinking and innovative approaches to learning.'
                            },
                            {
                                icon: Target,
                                title: 'Discipline',
                                description: 'We instill discipline and time management skills in our students.'
                            },
                            {
                                icon: Lightbulb,
                                title: 'Curiosity',
                                description: 'We nurture curiosity and a lifelong love for learning.'
                            }
                        ].map((value, index) => (
                            <motion.div
                                key={index}
                                className="text-center p-6"
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-primary rounded-full mb-4">
                                    <value.icon size={28} />
                                </div>
                                <h3 className="text-xl font-bold text-slate-900 mb-3">{value.title}</h3>
                                <p className="text-slate-600 leading-relaxed">{value.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Campus Locations */}
            <section className="py-10 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Our Campuses</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Multiple locations across Bangalore and Mysore
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-6">
                        {[
                            'Rajaji Nagar',
                            'Bannerghatta Road',
                            'Mysuru',
                            'Hubballi',
                            'Sahakaranagar',
                            'Jayanagar 1st Block'
                        ].map((location, index) => (
                            <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                                <h3 className="text-lg font-bold text-slate-900">{location}</h3>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
