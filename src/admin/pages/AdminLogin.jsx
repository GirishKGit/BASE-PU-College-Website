import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, AlertCircle } from 'lucide-react';
import { login } from '../utils/auth';
import Button from '../../components/Button';

const AdminLogin = () => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = (e) => {
        e.preventDefault();
        setError('');

        if (login(password)) {
            navigate('/admin/dashboard');
        } else {
            setError('Invalid password. Please try again.');
            setPassword('');
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-primary to-primary-dark flex items-center justify-center px-4">
            <div className="max-w-md w-full">
                <div className="bg-white rounded-xl shadow-2xl p-8">
                    <div className="text-center mb-8">
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-primary rounded-full mb-4">
                            <Lock size={32} className="text-white" />
                        </div>
                        <h1 className="text-3xl font-heading font-bold text-slate-900 mb-2">Admin Login</h1>
                        <p className="text-slate-600">BASE PU College</p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-2">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
                                placeholder="Enter admin password"
                                required
                            />
                        </div>

                        {error && (
                            <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-lg text-red-700 text-sm">
                                <AlertCircle size={18} />
                                <span>{error}</span>
                            </div>
                        )}

                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 text-sm text-blue-700">
                            <strong>Demo Credentials:</strong> Password is <code className="bg-blue-100 px-2 py-1 rounded">admin123</code>
                        </div>

                        <Button type="submit" variant="primary" className="w-full py-3 text-lg">
                            Login
                        </Button>
                    </form>

                    <div className="mt-6 text-center">
                        <a href="/" className="text-sm text-slate-600 hover:text-primary transition-colors">
                            ← Back to Website
                        </a>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
