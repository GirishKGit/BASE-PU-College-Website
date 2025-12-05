import React, { useState, useEffect } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import ImageUploader from '../components/ImageUploader';
import { getGallery, addImage, deleteImage } from '../utils/storage';
import Button from '../../components/Button';

const ManageGallery = () => {
    const [gallery, setGallery] = useState([]);
    const [isUploading, setIsUploading] = useState(false);
    const [formData, setFormData] = useState({
        title: '',
        category: 'Campus',
        image: ''
    });

    useEffect(() => {
        loadGallery();
    }, []);

    const loadGallery = () => {
        setGallery(getGallery());
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.image) {
            addImage(formData);
            resetForm();
            loadGallery();
        }
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this image?')) {
            deleteImage(id);
            loadGallery();
        }
    };

    const resetForm = () => {
        setFormData({ title: '', category: 'Campus', image: '' });
        setIsUploading(false);
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">Gallery</h1>
                        <p className="text-slate-600">Manage images and photos</p>
                    </div>
                    {!isUploading && (
                        <Button onClick={() => setIsUploading(true)} className="flex items-center gap-2">
                            <Plus size={20} />
                            Upload Image
                        </Button>
                    )}
                </div>

                {isUploading && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">Upload New Image</h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Image Title *</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    placeholder="Enter image title"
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
                                    <option value="Campus">Campus</option>
                                    <option value="Events">Events</option>
                                    <option value="Sports">Sports</option>
                                    <option value="Cultural">Cultural</option>
                                    <option value="Academic">Academic</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Image *</label>
                                <ImageUploader
                                    currentImage={formData.image}
                                    onImageSelect={(image) => setFormData({ ...formData, image })}
                                />
                            </div>

                            <div className="flex gap-4">
                                <Button type="submit" disabled={!formData.image}>
                                    Upload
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
                        <h2 className="text-xl font-bold text-slate-900">All Images ({gallery.length})</h2>
                    </div>

                    {gallery.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <p>No images uploaded yet. Click "Upload Image" to add one.</p>
                        </div>
                    ) : (
                        <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4 p-6">
                            {gallery.map((item) => (
                                <div key={item.id} className="group relative">
                                    <img
                                        src={item.image}
                                        alt={item.title}
                                        className="w-full h-48 object-cover rounded-lg"
                                    />
                                    <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex flex-col items-center justify-center p-4">
                                        <h3 className="text-white font-medium text-center mb-2">{item.title}</h3>
                                        <span className="text-xs text-white/80 mb-4">{item.category}</span>
                                        <button
                                            onClick={() => handleDelete(item.id)}
                                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center gap-2"
                                        >
                                            <Trash2 size={16} />
                                            Delete
                                        </button>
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

export default ManageGallery;
