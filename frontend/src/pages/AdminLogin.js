import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'sonner';
import { LockKey, User } from '@phosphor-icons/react';
import { motion } from 'framer-motion';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const AdminLogin = () => {
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const response = await axios.post(`${API}/admin/login`, credentials);
      localStorage.setItem('admin_token', response.data.access_token);
      toast.success('Login successful!');
      navigate('/admin/dashboard');
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Invalid credentials. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md"
      >
        <div className="text-center mb-8">
          <h1 className="text-3xl font-heading font-bold text-white mb-2" data-testid="admin-login-title">
            Admin <span className="text-gradient-gold">Login</span>
          </h1>
          <p className="text-[#A1A1AA] text-sm">IIHM BY MANAN Management Portal</p>
        </div>

        <div className="bg-[#121212] border border-[#27272A] rounded-lg p-8">
          <form onSubmit={handleSubmit} data-testid="admin-login-form">
            <div className="mb-6">
              <label className="block text-white text-sm font-medium mb-2" htmlFor="username">
                Username
              </label>
              <div className="relative">
                <User size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                <input
                  type="text"
                  id="username"
                  name="username"
                  value={credentials.username}
                  onChange={handleChange}
                  data-testid="admin-username-input"
                  className="w-full bg-transparent border-b border-white/20 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  placeholder="Enter username"
                  required
                />
              </div>
            </div>

            <div className="mb-8">
              <label className="block text-white text-sm font-medium mb-2" htmlFor="password">
                Password
              </label>
              <div className="relative">
                <LockKey size={20} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#A1A1AA]" />
                <input
                  type="password"
                  id="password"
                  name="password"
                  value={credentials.password}
                  onChange={handleChange}
                  data-testid="admin-password-input"
                  className="w-full bg-transparent border-b border-white/20 text-white pl-10 pr-4 py-3 focus:border-[#D4AF37] focus:outline-none transition-colors"
                  placeholder="Enter password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              data-testid="admin-login-btn"
              className="w-full px-8 py-4 bg-gradient-gold text-black font-medium rounded-full hover:scale-105 transition-transform duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? 'Logging in...' : 'Login'}
            </button>
          </form>

          <p className="text-[#A1A1AA] text-xs text-center mt-6">
            Default: username: admin, password: admin123
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default AdminLogin;