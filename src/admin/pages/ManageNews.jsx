import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import ImageUploader from '../components/ImageUploader';
import { getNews, addNews, updateNews, deleteNews } from '../utils/storage';
import Button from '../../components/Button';

const ManageNews = () => {
    const [newsList, setNewsList] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        title: '',
        date: '',
        category: 'Events',
        image: ''
    });

    useEffect(() => {
        loadNews();
    }, []);

    const loadNews = () => {
        setNewsList(getNews());
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingId) {
            updateNews(editingId, formData);
        } else {
            addNews(formData);
        }

        resetForm();
        loadNews();
    };

    const handleEdit = (news) => {
        setFormData({
            title: news.title,
            date: news.date,
            category: news.category,
            image: news.image
        });
        setEditingId(news.id);
        setIsEditing(true);
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this news item?')) {
            deleteNews(id);
            loadNews();
        }
    };

    const resetForm = () => {
        setFormData({ title: '', date: '', category: 'Events', image: '' });
        setEditingId(null);
        setIsEditing(false);
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">News & Events</h1>
                        <p className="text-slate-600">Manage news articles and events</p>
                    </div>
                    {!isEditing && (
                        <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
                            <Plus size={20} />
                            Add News
                        </Button>
                    )}
                </div>

                {isEditing && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">
                                {editingId ? 'Edit News' : 'Add New News'}
                            </h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    placeholder="Enter news title"
                                    required
                                />
                            </div>

                            <div className="grid md:grid-cols-2 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Date *</label>
                                    <input
                                        type="text"
                                        value={formData.date}
                                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                        placeholder="e.g., March 15, 2025"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Category *</label>
                                    <select
                                        value={formData.category}
                                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    >
                                        <option value="Events">Events</option>
                                        <option value="Academic">Academic</option>
                                        <option value="Seminar">Seminar</option>
                                        <option value="Sports">Sports</option>
                                        <option value="Cultural">Cultural</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Featured Image</label>
                                <ImageUploader
                                    currentImage={formData.image}
                                    onImageSelect={(image) => setFormData({ ...formData, image })}
                                />
                            </div>

                            <div className="flex gap-4">
                                <Button type="submit" className="flex items-center gap-2">
                                    <Save size={20} />
                                    {editingId ? 'Update' : 'Save'}
                                </Button>
                                <Button type="button" variant="secondary" onClick={resetForm}>
                                    Cancel
                                </Button>
                            </div>
                        </form>
                    </div>
                )}

                <div className="bg-white rounded-xl shadow-sm border border-slate-100">
                    <div className="p-6 border-b border-slate-100">
                        <h2 className="text-xl font-bold text-slate-900">All News ({newsList.length})</h2>
                    </div>

                    {newsList.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <p>No news articles yet. Click "Add News" to create one.</p>
                        </div>
                    ) : (
                        <div className="divide-y divide-slate-100">
                            {newsList.map((news) => (
                                <div key={news.id} className="p-6 hover:bg-slate-50 transition-colors">
                                    <div className="flex gap-4">
                                        {news.image && (
                                            <img
                                                src={news.image}
                                                alt={news.title}
                                                className="w-32 h-24 object-cover rounded-lg"
                                            />
                                        )}
                                        <div className="flex-1">
                                            <div className="flex items-start justify-between mb-2">
                                                <div>
                                                    <h3 className="text-lg font-bold text-slate-900 mb-1">{news.title}</h3>
                                                    <div className="flex items-center gap-3 text-sm text-slate-600">
                                                        <span>{news.date}</span>
                                                        <span className="px-2 py-1 bg-green-100 text-primary rounded text-xs font-medium">
                                                            {news.category}
                                                        </span>
                                                    </div>
                                                </div>
                                                <div className="flex gap-2">
                                                    <button
                                                        onClick={() => handleEdit(news)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    >
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(news.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </div>
                                            {news.createdAt && (
                                                <p className="text-xs text-slate-500">
                                                    Created: {new Date(news.createdAt).toLocaleString()}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
};

export default ManageNews;
