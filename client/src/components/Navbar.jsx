import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Menu, X, ShieldCheck, LogOut, User, Compass } from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsOpen(false);
    navigate('/');
  };

  const getDashboardLink = () => {
    return user?.role === 'worker' ? '/worker-dashboard' : '/hr-dashboard';
  };

  return (
    <nav className="glass-nav text-white sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2 text-xl font-bold tracking-tight">
              <ShieldCheck className="h-6 w-6 text-blue-400" />
              <span className="text-white">Worked</span>
              <span className="bg-blue-600 text-white px-2 py-0.5 rounded text-sm font-black tracking-wide shadow-sm">IN</span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-5">
            <Link to="/explore" className="flex items-center space-x-1.5 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all duration-200 font-medium text-sm">
              <Compass className="h-4 w-4" />
              <span>Explore</span>
            </Link>

            {user ? (
              <>
                <Link to={getDashboardLink()} className="flex items-center space-x-1.5 text-slate-300 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/5 transition-all duration-200 font-medium text-sm">
                  <User className="h-4 w-4" />
                  <span>Dashboard</span>
                </Link>
                <div className="text-xs text-slate-400 border-l border-slate-700 pl-4 py-1.5 select-none">
                  <span>Signed in as </span>
                  <span className="font-semibold text-blue-400">
                    {user.name} ({user.role === 'hr' ? 'HR' : user.workerRole})
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="flex items-center space-x-1 bg-red-600/70 hover:bg-red-600 text-white px-3.5 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 active:scale-95 shadow-sm"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="text-slate-300 hover:text-white font-semibold transition duration-150 text-sm px-3 py-1.5 rounded-lg hover:bg-white/5"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg text-sm font-semibold shadow-sm transition-all duration-200 active:scale-95"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/50 focus:outline-none transition-colors"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-slate-900 border-t border-slate-800 px-3 pt-2 pb-4 space-y-1 shadow-inner animate-fadeIn">
          <Link
            to="/explore"
            onClick={() => setIsOpen(false)}
            className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
          >
            Explore
          </Link>

          {user ? (
            <>
              <Link
                to={getDashboardLink()}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2.5 rounded-lg text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
              >
                Dashboard
              </Link>
              <div className="px-3 py-2 text-xs text-slate-400 border-t border-slate-800 my-2 pt-3">
                Signed in as <span className="font-semibold text-blue-400">{user.name}</span>
              </div>
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center space-x-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2.5 rounded-lg text-base font-semibold shadow-md active:scale-95 transition-all"
              >
                <LogOut className="h-5 w-5" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="pt-3 border-t border-slate-800 space-y-2">
              <Link
                to="/login"
                onClick={() => setIsOpen(false)}
                className="block text-center px-3 py-2 rounded-lg text-base font-semibold text-slate-300 hover:text-white hover:bg-slate-800 transition-all"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={() => setIsOpen(false)}
                className="block text-center bg-blue-600 hover:bg-blue-500 text-white px-4 py-2.5 rounded-lg text-base font-semibold shadow-md active:scale-95 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
