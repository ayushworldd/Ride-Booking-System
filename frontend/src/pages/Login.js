import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Car } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLogin, setIsLogin] = useState(true);
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isLogin) {
                const res = await axios.post('http://localhost:8080/api/auth/login', { email, password });
                if (res.data.error) {
                    alert(res.data.error);
                } else {
                    login(res.data);
                    navigate('/');
                }
            } else {
                const res = await axios.post('http://localhost:8080/api/auth/register', { email, password, name: email.split('@')[0] });
                if (res.data.error) {
                    alert(res.data.error);
                } else {
                    setIsLogin(true);
                    alert('Registration successful, please login.');
                }
            }
        } catch (error) {
            console.error('Auth error', error);
            alert('Authentication failed!');
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 bg-opacity-90 backdrop-blur-md">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-2xl w-full max-w-sm">
                <div className="flex justify-center mb-6">
                    <Car className="w-12 h-12 text-black dark:text-white" />
                </div>
                <h2 className="text-3xl font-bold text-center text-gray-900 dark:text-white mb-2">RideGo</h2>
                <p className="text-center text-gray-500 mb-8">{isLogin ? 'Sign in to request a ride' : 'Create an account to ride'}</p>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition" required />
                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Password" className="w-full px-4 py-3 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-black dark:focus:ring-white transition" required />
                    <button type="submit" className="w-full py-3 bg-black dark:bg-white text-white dark:text-black font-bold rounded-lg shadow-lg hover:scale-[1.02] transition-transform">
                        {isLogin ? 'Sign In' : 'Sign Up'}
                    </button>
                </form>
                <div className="mt-6 text-center text-sm font-medium text-gray-500">
                    {isLogin ? "Don't have an account? " : "Already have an account? "}
                    <button onClick={() => setIsLogin(!isLogin)} className="text-blue-500 hover:text-blue-600 transition">
                        {isLogin ? 'Sign up' : 'Sign in'}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Login;
