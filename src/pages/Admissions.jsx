import React, { useState } from 'react';
import { CheckCircle, Calendar, FileText, UserCheck, Phone, Mail, MapPin } from 'lucide-react';
import Button from '../components/Button';
import { motion } from 'framer-motion';

const Admissions = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        gender: 'male',
        schoolName: '',
        stream: '',
        preferredCollege: '',
        preferredCourse: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log('Form submitted:', formData);
        alert('Thank you for your enquiry! We will contact you soon.');
    };

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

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
                        Admissions 2025-26
                    </motion.h1>
                    <motion.p
                        className="text-xl text-green-100 max-w-3xl mx-auto"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                    >
                        Begin your journey to excellence. Admissions are now open!
                    </motion.p>
                </div>
            </section>

            {/* Admission Process */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-heading font-bold text-slate-900 mb-4">Admission Process</h2>
                        <p className="text-slate-600 max-w-2xl mx-auto">
                            Follow these simple steps to secure your admission
                        </p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        {[
                            { icon: FileText, title: 'Submit Enquiry', description: 'Fill out the online enquiry form' },
                            { icon: Phone, title: 'Counseling', description: 'Our team will contact you for counseling' },
                            { icon: UserCheck, title: 'Document Verification', description: 'Submit required documents' },
                            { icon: CheckCircle, title: 'Confirmation', description: 'Complete fee payment and confirm admission' }
                        ].map((step, index) => (
                            <div key={index} className="text-center">
                                <div className="relative">
                                    <div className="w-20 h-20 bg-green-100 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                                        <step.icon size={32} />
                                    </div>
                                    <div className="absolute top-10 left-1/2 transform -translate-x-1/2 -z-10">
                                        <span className="text-6xl font-bold text-slate-100">{index + 1}</span>
                                    </div>
                                </div>
                                <h3 className="text-lg font-bold text-slate-900 mb-2">{step.title}</h3>
                                <p className="text-slate-600 text-sm">{step.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Enquiry Form */}
            <section className="py-10 bg-slate-50">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-white rounded-xl shadow-lg p-8 md:p-12">
                        <h2 className="text-3xl font-heading font-bold text-slate-900 mb-2 text-center">Admission Enquiry</h2>
                        <p className="text-slate-600 text-center mb-8">Fill out the form below and we'll get back to you soon</p>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Name *</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                        placeholder="Enter your full name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Email *</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                        placeholder="Enter your email"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Phone Number *</label>
                                <input
                                    type="tel"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                    placeholder="Enter your phone number"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Gender *</label>
                                <div className="flex gap-6">
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="male"
                                            checked={formData.gender === 'male'}
                                            onChange={handleChange}
                                            className="mr-2 text-primary focus:ring-primary"
                                        />
                                        <span className="text-slate-700">Male</span>
                                    </label>
                                    <label className="flex items-center">
                                        <input
                                            type="radio"
                                            name="gender"
                                            value="female"
                                            checked={formData.gender === 'female'}
                                            onChange={handleChange}
                                            className="mr-2 text-primary focus:ring-primary"
                                        />
                                        <span className="text-slate-700">Female</span>
                                    </label>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">School Name *</label>
                                    <input
                                        type="text"
                                        name="schoolName"
                                        value={formData.schoolName}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                        placeholder="Enter your school name"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Stream *</label>
                                    <select
                                        name="stream"
                                        value={formData.stream}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                    >
                                        <option value="">Select Stream</option>
                                        <option value="PCMB">Science (PCMB)</option>
                                        <option value="PCMC">Science (PCMC)</option>
                                        <option value="Commerce">Commerce</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Preferred College *</label>
                                    <select
                                        name="preferredCollege"
                                        value={formData.preferredCollege}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                    >
                                        <option value="">Select College</option>
                                        <option value="Rajaji Nagar">Rajaji Nagar</option>
                                        <option value="Bannerghatta Road">Bannerghatta Road</option>
                                        <option value="Mysuru">Mysuru</option>
                                        <option value="Hubballi">Hubballi</option>
                                        <option value="Sahakaranagar">Sahakaranagar</option>
                                        <option value="Jayanagar">Jayanagar 1st Block</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Preferred Course *</label>
                                    <input
                                        type="text"
                                        name="preferredCourse"
                                        value={formData.preferredCourse}
                                        onChange={handleChange}
                                        required
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                        placeholder="e.g., JEE/NEET Integrated"
                                    />
                                </div>
                            </div>

                            <div className="pt-4">
                                <Button type="submit" variant="primary" className="w-full py-4 text-lg">
                                    Submit Enquiry
                                </Button>
                            </div>
                        </form>
                    </div>
                </div>
            </section>

            {/* Contact Info */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-heading font-bold text-slate-900 mb-4">Need Help?</h2>
                        <p className="text-slate-600">Reach out to us for any admission-related queries</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 text-primary rounded-full mb-4">
                                <Phone size={24} />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2">Call Us</h3>
                            <p className="text-slate-600">+91 80 2662 2726</p>
                            <p className="text-slate-600">+91 93539 09159</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-14 h-14 bg-orange-100 text-secondary rounded-full mb-4">
                                <Mail size={24} />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2">Email Us</h3>
                            <p className="text-slate-600">enquiry@basepucollege.edu.in</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-14 h-14 bg-green-100 text-primary rounded-full mb-4">
                                <MapPin size={24} />
                            </div>
                            <h3 className="font-bold text-slate-900 mb-2">Visit Us</h3>
                            <p className="text-slate-600">Multiple campuses across Bangalore & Mysore</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Admissions;
