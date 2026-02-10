import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.post('http://localhost:5000/api/auth/login', { email, password });
            localStorage.setItem('userInfo', JSON.stringify(data));
            navigate('/');
        } catch (error) {
            setError(error.response?.data?.message || 'Invalid email or password');
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 relative">
            <div className="w-full max-w-md p-8 bg-white border border-[#E5E7EB] rounded-2xl shadow-sm relative z-10">
                <div className="text-center mb-8">
                    <Link to="/" className="text-3xl font-bold tracking-tight block mb-6 text-[#111111]">
                        Hence<span className="text-[#2563EB]">prove</span>
                    </Link>
                    <h2 className="text-xl font-bold text-[#111111]">Welcome Back</h2>
                    <p className="text-gray-500 text-sm mt-2">Sign in to continue learning</p>
                </div>

                {error && <div className="mb-4 p-3 bg-red-50 text-red-600 text-sm rounded-lg text-center border border-red-100">{error}</div>}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Email Address</label>
                        <input
                            type="email"
                            required
                            className="w-full bg-white border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-bold mb-2 text-gray-700">Password</label>
                        <input
                            type="password"
                            required
                            className="w-full bg-white border border-[#E5E7EB] rounded-lg px-4 py-3 focus:outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB] transition-all"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 bg-[#2563EB] hover:bg-[#1D4ED8] text-white rounded-lg font-bold transition-colors shadow-sm shadow-blue-500/30"
                    >
                        Sign In
                    </button>
                </form>

                <div className="mt-6 text-center text-sm text-gray-500">
                    Don't have an account? <Link to="/register" className="text-[#2563EB] font-semibold hover:underline">Sign Up</Link>
                </div>
            </div>
        </div>
    );
};

export default Login;
