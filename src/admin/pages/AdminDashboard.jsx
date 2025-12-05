import React from 'react';
import { Newspaper, Trophy, Image, Users } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { getNews, getToppers, getGallery } from '../utils/storage';

const AdminDashboard = () => {
    const newsCount = getNews().length;
    const toppersCount = getToppers().length;
    const galleryCount = getGallery().length;

    const stats = [
        { icon: Newspaper, label: 'News & Events', value: newsCount, color: 'bg-blue-100 text-blue-600' },
        { icon: Trophy, label: 'Toppers', value: toppersCount, color: 'bg-green-100 text-green-600' },
        { icon: Image, label: 'Gallery Images', value: galleryCount, color: 'bg-purple-100 text-purple-600' },
        { icon: Users, label: 'Total Visits', value: '---', color: 'bg-orange-100 text-orange-600' },
    ];

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">Dashboard</h1>
                    <p className="text-slate-600">Welcome to BASE Admin Panel</p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                                <div className={`inline-flex items-center justify-center w-12 h-12 ${stat.color} rounded-lg mb-4`}>
                                    <Icon size={24} />
                                </div>
                                <div className="text-3xl font-bold text-slate-900 mb-1">{stat.value}</div>
                                <div className="text-sm text-slate-600 font-medium">{stat.label}</div>
                            </div>
                        );
                    })}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900 mb-4">Quick Actions</h2>
                        <div className="space-y-3">
                            <a href="/admin/news" className="block p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                <div className="font-medium text-slate-900">Add News Article</div>
                                <div className="text-sm text-slate-600">Create a new news or event post</div>
                            </a>
                            <a href="/admin/results" className="block p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                <div className="font-medium text-slate-900">Add Topper</div>
                                <div className="text-sm text-slate-600">Add a new topper to the results page</div>
                            </a>
                            <a href="/admin/gallery" className="block p-4 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                                <div className="font-medium text-slate-900">Upload Images</div>
                                <div className="text-sm text-slate-600">Add images to the gallery</div>
                            </a>
                        </div>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900 mb-4">System Info</h2>
                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-600">Storage Type</span>
                                <span className="font-medium text-slate-900">LocalStorage</span>
                            </div>
                            <div className="flex justify-between py-2 border-b border-slate-100">
                                <span className="text-slate-600">Environment</span>
                                <span className="font-medium text-slate-900">Development</span>
                            </div>
                            <div className="flex justify-between py-2">
                                <span className="text-slate-600">Last Login</span>
                                <span className="font-medium text-slate-900">{new Date().toLocaleDateString()}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-6 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                    <div className="flex gap-3">
                        <div className="text-yellow-600">⚠️</div>
                        <div>
                            <div className="font-medium text-yellow-900 mb-1">Demo Mode</div>
                            <div className="text-sm text-yellow-700">
                                This admin panel uses localStorage for data storage. Data will be lost if browser cache is cleared.
                                For production use, implement a proper backend with database storage.
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;
