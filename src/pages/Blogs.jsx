import React from 'react';
import { User, Calendar, ArrowRight } from 'lucide-react';

const Blogs = () => {
    const blogs = [
        {
            id: 1,
            title: "Tips for Cracking JEE Advanced 2026",
            author: "Dr. H.S. Nagaraja",
            date: "May 10, 2025",
            category: "Academics",
            excerpt: "A comprehensive guide to preparing for one of the toughest engineering entrance exams, focusing on conceptual clarity and problem-solving strategies.",
            image: "/blog_jee_advanced.png"
        },
        {
            id: 2,
            title: "Balancing Board Exams and Competitive Tests",
            author: "Academic Team",
            date: "April 28, 2025",
            category: "Student Life",
            excerpt: "Learn how to manage your time effectively to excel in both your II PUC board exams and competitive entrance tests like KCET and NEET.",
            image: "/blog_board_exams.png"
        },
        {
            id: 3,
            title: "The Importance of Mental Health During Exams",
            author: "Student Counselor",
            date: "April 15, 2025",
            category: "Wellness",
            excerpt: "Strategies for managing stress, maintaining a healthy routine, and staying positive during the high-pressure exam season.",
            image: "/blog_mental_health.png"
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-12">
                    <h1 className="text-4xl font-heading font-bold text-primary mb-4">Our Blog</h1>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Insights, tips, and stories from the BASE PU College community to help you succeed.
                    </p>
                </div>

                <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                    {blogs.map((blog) => (
                        <div key={blog.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 border border-slate-100 flex flex-col">
                            <div className="relative h-48">
                                <img
                                    src={blog.image}
                                    alt={blog.title}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute top-4 left-4 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold shadow-sm">
                                    {blog.category}
                                </div>
                            </div>
                            <div className="p-6 flex-grow flex flex-col">
                                <div className="flex items-center gap-4 text-xs text-slate-500 mb-3">
                                    <div className="flex items-center gap-1">
                                        <User size={14} />
                                        <span>{blog.author}</span>
                                    </div>
                                    <div className="flex items-center gap-1">
                                        <Calendar size={14} />
                                        <span>{blog.date}</span>
                                    </div>
                                </div>
                                <h3 className="text-xl font-bold text-slate-800 mb-3 line-clamp-2 hover:text-primary transition-colors cursor-pointer">
                                    {blog.title}
                                </h3>
                                <p className="text-slate-600 text-sm line-clamp-3 mb-4 flex-grow">
                                    {blog.excerpt}
                                </p>
                                <button className="flex items-center gap-2 text-primary font-semibold text-sm hover:text-primary-dark transition-colors group mt-auto">
                                    Read Article
                                    <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blogs;
