import React from 'react';
import AdminLayout from '../components/AdminLayout';

const ManageContent = () => {
    return (
        <AdminLayout>
            <div className="max-w-7xl">
                <div className="mb-8">
                    <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">Content Management</h1>
                    <p className="text-slate-600">Edit general website content</p>
                </div>

                <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                    <h2 className="text-lg font-bold text-blue-900 mb-2">Coming Soon</h2>
                    <p className="text-blue-700">
                        This section will allow you to edit:
                    </p>
                    <ul className="list-disc list-inside text-blue-700 mt-2 space-y-1">
                        <li>About Us content</li>
                        <li>Mission & Vision statements</li>
                        <li>Contact information</li>
                        <li>Campus locations</li>
                        <li>Hero section text</li>
                    </ul>
                </div>
            </div>
        </AdminLayout>
    );
};

export default ManageContent;
