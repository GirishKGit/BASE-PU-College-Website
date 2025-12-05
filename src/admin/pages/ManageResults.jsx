import React, { useState, useEffect } from 'react';
import { Plus, Edit2, Trash2, Save, X } from 'lucide-react';
import AdminLayout from '../components/AdminLayout';
import { getToppers, addTopper, updateTopper, deleteTopper } from '../utils/storage';
import Button from '../../components/Button';

const ManageResults = () => {
    const [toppersList, setToppersList] = useState([]);
    const [isEditing, setIsEditing] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        rank: '',
        percentage: '',
        stream: 'PCMB'
    });

    useEffect(() => {
        loadToppers();
    }, []);

    const loadToppers = () => {
        setToppersList(getToppers());
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (editingId) {
            updateTopper(editingId, formData);
        } else {
            addTopper(formData);
        }

        resetForm();
        loadToppers();
    };

    const handleEdit = (topper) => {
        setFormData({
            name: topper.name,
            rank: topper.rank,
            percentage: topper.percentage,
            stream: topper.stream
        });
        setEditingId(topper.id);
        setIsEditing(true);
    };

    const handleDelete = (id) => {
        if (confirm('Are you sure you want to delete this topper?')) {
            deleteTopper(id);
            loadToppers();
        }
    };

    const resetForm = () => {
        setFormData({ name: '', rank: '', percentage: '', stream: 'PCMB' });
        setEditingId(null);
        setIsEditing(false);
    };

    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">Results & Toppers</h1>
                        <p className="text-slate-600">Manage toppers and results data</p>
                    </div>
                    {!isEditing && (
                        <Button onClick={() => setIsEditing(true)} className="flex items-center gap-2">
                            <Plus size={20} />
                            Add Topper
                        </Button>
                    )}
                </div>

                {isEditing && (
                    <div className="bg-white rounded-xl p-6 shadow-sm border border-slate-100 mb-8">
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-bold text-slate-900">
                                {editingId ? 'Edit Topper' : 'Add New Topper'}
                            </h2>
                            <button onClick={resetForm} className="text-slate-400 hover:text-slate-600">
                                <X size={24} />
                            </button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-2">Student Name *</label>
                                <input
                                    type="text"
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    placeholder="Enter student name"
                                    required
                                />
                            </div>

                            <div className="grid md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">State Rank *</label>
                                    <input
                                        type="number"
                                        value={formData.rank}
                                        onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                        placeholder="e.g., 4"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Percentage *</label>
                                    <input
                                        type="text"
                                        value={formData.percentage}
                                        onChange={(e) => setFormData({ ...formData, percentage: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                        placeholder="e.g., 99.7%"
                                        required
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-2">Stream *</label>
                                    <select
                                        value={formData.stream}
                                        onChange={(e) => setFormData({ ...formData, stream: e.target.value })}
                                        className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none"
                                    >
                                        <option value="PCMB">PCMB</option>
                                        <option value="PCMC">PCMC</option>
                                        <option value="Commerce">Commerce</option>
                                    </select>
                                </div>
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
                        <h2 className="text-xl font-bold text-slate-900">All Toppers ({toppersList.length})</h2>
                    </div>

                    {toppersList.length === 0 ? (
                        <div className="p-12 text-center text-slate-500">
                            <p>No toppers added yet. Click "Add Topper" to create one.</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full">
                                <thead className="bg-slate-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Name</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Rank</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Percentage</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Stream</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-slate-100">
                                    {toppersList.map((topper) => (
                                        <tr key={topper.id} className="hover:bg-slate-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="font-medium text-slate-900">{topper.name}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-slate-900">{topper.rank}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-primary font-bold">{topper.percentage}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className="px-2 py-1 bg-green-100 text-primary rounded text-xs font-medium">
                                                    {topper.stream}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right">
                                                <div className="flex gap-2 justify-end">
                                                    <button
                                                        onClick={() => handleEdit(topper)}
                                                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    >
                                                        <Edit2 size={18} />
                                                    </button>
                                                    <button
                                                        onClick={() => handleDelete(topper.id)}
                                                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    >
                                                        <Trash2 size={18} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </AdminLayout>
    );
};

export default ManageResults;
