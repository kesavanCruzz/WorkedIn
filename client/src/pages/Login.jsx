import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { Briefcase, Building2, Mail, Lock } from 'lucide-react';

const Login = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Tab state: 'worker' | 'hr'
  const [activeTab, setActiveTab] = useState('worker');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      return toast.error('Please fill in all fields');
    }

    setLoading(true);
    try {
      let response;
      if (activeTab === 'worker') {
        response = await authAPI.workerLogin({ email, password });
        toast.success(`Welcome back, ${response.data.user.name}!`);
        login(response.data.token, response.data.user);
        navigate('/worker-dashboard');
      } else {
        response = await authAPI.hrLogin({ email, password });
        toast.success(`Welcome back, ${response.data.user.name}!`);
        login(response.data.token, response.data.user);
        navigate('/hr-dashboard');
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Login failed. Please check your credentials.';
      toast.error(errMsg);
    } finally {
      setFormData({ email: '', password: '' });
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 grid-bg">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100/80 animate-fadeInUp">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Sign In to <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">WorkedIn</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">
            New here?{' '}
            <Link to="/register" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
              create a new account
            </Link>
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => {
              setActiveTab('worker');
              setFormData({ email: '', password: '' });
            }}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${
              activeTab === 'worker'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/20'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Briefcase className="h-4 w-4" />
            <span>Worker</span>
          </button>
          <button
            onClick={() => {
              setActiveTab('hr');
              setFormData({ email: '', password: '' });
            }}
            className={`flex-1 flex items-center justify-center space-x-2 py-2.5 text-sm font-bold rounded-lg transition-all duration-200 ${
              activeTab === 'hr'
                ? 'bg-white text-blue-600 shadow-sm border border-slate-200/20'
                : 'text-slate-500 hover:text-slate-800'
            }`}
          >
            <Building2 className="h-4 w-4" />
            <span>HR Manager</span>
          </button>
        </div>

        <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
          <div className="space-y-4">
            {/* Email Field */}
            <div>
              <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                Email Address
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Mail className="h-5 w-5" />
                </div>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                  placeholder="name@company.com"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                Password
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                  <Lock className="h-5 w-5" />
                </div>
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  value={formData.password}
                  onChange={handleChange}
                  className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                  placeholder="••••••••"
                />
              </div>
            </div>
          </div>

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-500/10 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed transition duration-200 active:scale-[0.98]"
            >
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
