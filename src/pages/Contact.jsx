import React from 'react';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';

const Contact = () => {
    const campuses = [
        {
            name: 'Rajaji Nagar',
            address: '27, Bull Temple Rd, Basavanagudi, Bengaluru, Karnataka 560004',
            phone: '+91 80 2662 2726',
            email: 'rajajinagar@basepucollege.edu.in'
        },
        {
            name: 'Bannerghatta Road',
            address: 'Bannerghatta Road, Bengaluru, Karnataka',
            phone: '+91 80 4260 4600',
            email: 'bannerghatta@basepucollege.edu.in'
        },
        {
            name: 'Mysuru',
            address: 'Mysuru Campus, Karnataka',
            phone: '+91 93539 09159',
            email: 'mysuru@basepucollege.edu.in'
        },
        {
            name: 'Hubballi',
            address: 'Hubballi Campus, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'hubballi@basepucollege.edu.in'
        },
        {
            name: 'Sahakaranagar',
            address: 'Sahakaranagar, Bengaluru, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'sahakaranagar@basepucollege.edu.in'
        },
        {
            name: 'Jayanagar 1st Block',
            address: 'Jayanagar 1st Block, Bengaluru, Karnataka',
            phone: '+91 80 2662 2726',
            email: 'jayanagar@basepucollege.edu.in'
        }
    ];

    return (
        <div className="flex flex-col w-full">
            {/* Compact Hero with Quick Actions */}
            <section className="bg-primary py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div>
                            <h1 className="text-3xl md:text-4xl font-heading font-bold text-white mb-2">
                                Contact Us
                            </h1>
                            <p className="text-green-100">We're here to help! Reach out anytime.</p>
                        </div>
                        <div className="flex flex-wrap gap-3">
                            <a href="tel:+918026622726" className="inline-flex items-center gap-2 bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-green-50 transition-colors">
                                <Phone size={18} />
                                <span>Call Now</span>
                            </a>
                            <a href="https://wa.me/918026622726" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 bg-secondary text-white px-4 py-2 rounded-lg font-medium hover:bg-orange-600 transition-colors">
                                <MessageCircle size={18} />
                                <span>WhatsApp</span>
                            </a>
                            <a href="mailto:info@basepucollege.edu.in" className="inline-flex items-center gap-2 border-2 border-white text-white px-4 py-2 rounded-lg font-medium hover:bg-white/10 transition-colors">
                                <Mail size={18} />
                                <span>Email</span>
                            </a>
                        </div>
                    </div>
                </div>
            </section>


            {/* Contact Info */}
            <section className="py-10 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8 mb-16">
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-primary rounded-full mb-4">
                                <Phone size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Call Us</h3>
                            <p className="text-slate-600">+91 80 2662 2726</p>
                            <p className="text-slate-600">+91 93539 09159</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-orange-100 text-secondary rounded-full mb-4">
                                <Mail size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Email Us</h3>
                            <p className="text-slate-600">enquiry@basepucollege.edu.in</p>
                        </div>
                        <div className="text-center p-6">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 text-primary rounded-full mb-4">
                                <Clock size={28} />
                            </div>
                            <h3 className="text-xl font-bold text-slate-900 mb-2">Office Hours</h3>
                            <p className="text-slate-600">Mon - Sat: 9:00 AM - 5:00 PM</p>
                            <p className="text-slate-600">Sunday: Closed</p>
                        </div>
                    </div>

                    {/* Campus Locations */}
                    <div className="mt-16">
                        <h2 className="text-3xl font-heading font-bold text-slate-900 mb-12 text-center">Our Campuses</h2>
                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {campuses.map((campus, index) => (
                                <div key={index} className="bg-slate-50 rounded-xl p-6 border border-slate-200 hover:shadow-md transition-shadow">
                                    <div className="flex items-start gap-3 mb-4">
                                        <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center flex-shrink-0">
                                            <MapPin size={20} className="text-white" />
                                        </div>
                                        <div>
                                            <h3 className="text-lg font-bold text-slate-900 mb-2">{campus.name}</h3>
                                            <p className="text-sm text-slate-600 mb-3">{campus.address}</p>
                                        </div>
                                    </div>
                                    <div className="space-y-2 pl-13">
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Phone size={16} className="text-primary" />
                                            <span>{campus.phone}</span>
                                        </div>
                                        <div className="flex items-center gap-2 text-sm text-slate-600">
                                            <Mail size={16} className="text-primary" />
                                            <span>{campus.email}</span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Map Placeholder */}
            <section className="py-16 bg-slate-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="bg-slate-200 rounded-xl h-96 flex items-center justify-center">
                        <div className="text-center">
                            <MapPin size={48} className="text-slate-400 mx-auto mb-4" />
                            <p className="text-slate-500 text-lg">Interactive Map Coming Soon</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Contact;
