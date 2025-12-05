import React from 'react';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Events = () => {
    const events = [
        {
            id: 1,
            title: "Annual Science Exhibition 2025",
            date: "March 15, 2025",
            time: "9:00 AM - 4:00 PM",
            location: "Main Auditorium, Basavanagudi Campus",
            description: "Showcasing innovative projects from our talented students across all science streams.",
            image: "https://images.unsplash.com/photo-1564981797816-1043664bf78d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 2,
            title: "Career Guidance Workshop",
            date: "April 05, 2025",
            time: "10:00 AM - 1:00 PM",
            location: "Seminar Hall, Rajajinagar Campus",
            description: "Expert session on career paths after II PUC, featuring industry leaders and alumni.",
            image: "https://images.unsplash.com/photo-1544531586-fde5298cdd40?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        },
        {
            id: 3,
            title: "Inter-College Sports Meet",
            date: "April 20-22, 2025",
            time: "8:00 AM onwards",
            location: "University Grounds",
            description: "Three days of intense sports competition involving colleges from across the state.",
            image: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-heading font-bold text-primary mb-4">Upcoming Events</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Stay updated with the latest happenings, workshops, and celebrations at BASE PU College.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {events.map((event) => (
                        <div key={event.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100">
                            <div className="relative h-48">
                                <img
                                    src={event.image}
                                    alt={event.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary shadow-sm">
                                    Upcoming
                                </div>
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2">{event.title}</h3>
                                <div className="space-y-2 mb-4 text-sm text-slate-600">
                                    <div className="flex items-center gap-2">
                                        <Calendar size={16} className="text-accent" />
                                        <span>{event.date}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Clock size={16} className="text-accent" />
                                        <span>{event.time}</span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <MapPin size={16} className="text-accent" />
                                        <span className="truncate">{event.location}</span>
                                    </div>
                                </div>
                                <p className="text-slate-600 text-sm line-clamp-3 mb-4">
                                    {event.description}
                                </p>
                                <button className="w-full py-2 px-4 bg-slate-50 hover:bg-slate-100 text-primary font-semibold rounded-lg transition-colors border border-slate-200">
                                    View Details
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Events;
