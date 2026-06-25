import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { toast } from 'react-hot-toast';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';
import { Briefcase, Building2, User, Mail, Lock, FileText, Code } from 'lucide-react';

const Register = () => {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();
  
  // Tab state: 'worker' | 'hr'
  const [activeTab, setActiveTab] = useState('worker');
  const [loading, setLoading] = useState(false);

  // Worker Register Form Data
  const [workerData, setWorkerData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'employee',
    skills: '',
    bio: '',
  });

  // HR Register Form Data
  const [hrData, setHrData] = useState({
    hrName: '',
    email: '',
    password: '',
    companyName: '',
  });

  const handleWorkerChange = (e) => {
    setWorkerData({
      ...workerData,
      [e.target.name]: e.target.value,
    });
  };

  const handleHrChange = (e) => {
    setHrData({
      ...hrData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      let response;
      if (activeTab === 'worker') {
        const { name, email, password, role, skills, bio } = workerData;

        if (!name || !email || !password || !role) {
          setLoading(false);
          return toast.error('Please fill in all required fields');
        }

        response = await authAPI.workerRegister({
          name,
          email,
          password,
          role,
          skills,
          bio,
        });

        toast.success('Worker registration successful!');
        login(response.data.token, response.data.user);
        navigate('/worker-dashboard');
      } else {
        const { hrName, email, password, companyName } = hrData;

        if (!hrName || !email || !password || !companyName) {
          setLoading(false);
          return toast.error('Please fill in all required fields');
        }

        response = await authAPI.hrRegister({
          hrName,
          email,
          password,
          companyName,
        });

        toast.success('HR Account registration successful!');
        login(response.data.token, response.data.user);
        navigate('/hr-dashboard');
      }
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Registration failed. Email might already be taken.';
      toast.error(errMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 bg-slate-50 grid-bg">
      <div className="max-w-md w-full space-y-8 bg-white p-8 rounded-2xl shadow-xl border border-slate-100/80 animate-fadeInUp">
        <div className="text-center">
          <h2 className="text-3xl font-black text-slate-900 tracking-tight">
            Join <span className="bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">WorkedIn</span>
          </h2>
          <p className="mt-2 text-sm text-slate-500 font-medium">
            Already registered?{' '}
            <Link to="/login" className="font-bold text-blue-600 hover:text-blue-500 transition-colors">
              Sign in
            </Link>
          </p>
        </div>

        {/* Tab Toggle */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setActiveTab('worker')}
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
            onClick={() => setActiveTab('hr')}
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

        <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
          {activeTab === 'worker' ? (
            /* Worker Fields */
            <div className="space-y-4">
              <div>
                <label htmlFor="worker-name" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    id="worker-name"
                    name="name"
                    type="text"
                    required
                    value={workerData.name}
                    onChange={handleWorkerChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="Jane Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="worker-email" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Email Address <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    id="worker-email"
                    name="email"
                    type="email"
                    required
                    value={workerData.email}
                    onChange={handleWorkerChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="worker-password" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    id="worker-password"
                    name="password"
                    type="password"
                    required
                    value={workerData.password}
                    onChange={handleWorkerChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="worker-role" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Desired Role <span className="text-red-500">*</span>
                </label>
                <select
                  id="worker-role"
                  name="role"
                  value={workerData.role}
                  onChange={handleWorkerChange}
                  className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 text-sm focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                >
                  <option value="employee">Employee</option>
                  <option value="intern">Intern</option>
                </select>
              </div>

              <div>
                <label htmlFor="worker-skills" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Skills (comma separated)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Code className="h-5 w-5" />
                  </div>
                  <input
                    id="worker-skills"
                    name="skills"
                    type="text"
                    value={workerData.skills}
                    onChange={handleWorkerChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="React, Node.js, CSS"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="worker-bio" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Short Bio
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-3.5 pointer-events-none text-slate-400">
                    <FileText className="h-5 w-5" />
                  </div>
                  <textarea
                    id="worker-bio"
                    name="bio"
                    rows="3"
                    value={workerData.bio}
                    onChange={handleWorkerChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="Tell us about your professional background..."
                  ></textarea>
                </div>
              </div>
            </div>
          ) : (
            /* HR Fields */
            <div className="space-y-4">
              <div>
                <label htmlFor="hr-name" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Your Full Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <User className="h-5 w-5" />
                  </div>
                  <input
                    id="hr-name"
                    name="hrName"
                    type="text"
                    required
                    value={hrData.hrName}
                    onChange={handleHrChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="John Doe"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hr-email" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Work Email <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Mail className="h-5 w-5" />
                  </div>
                  <input
                    id="hr-email"
                    name="email"
                    type="email"
                    required
                    value={hrData.email}
                    onChange={handleHrChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="john@company.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hr-password" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Password <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Lock className="h-5 w-5" />
                  </div>
                  <input
                    id="hr-password"
                    name="password"
                    type="password"
                    required
                    value={hrData.password}
                    onChange={handleHrChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="••••••••"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="hr-company" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                  Company Name <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <input
                    id="hr-company"
                    name="companyName"
                    type="text"
                    required
                    value={hrData.companyName}
                    onChange={handleHrChange}
                    className="pl-11 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-blue-500 focus:ring-1"
                    placeholder="Globex Corporation"
                  />
                </div>
              </div>
            </div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full flex justify-center py-3 px-4 border border-transparent rounded-xl shadow-lg shadow-blue-500/10 text-sm font-bold text-white bg-blue-600 hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400 disabled:cursor-not-allowed transition duration-200 active:scale-[0.98]"
            >
              {loading ? 'Registering...' : 'Register'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;
