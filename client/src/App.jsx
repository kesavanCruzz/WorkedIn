import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, AuthContext } from './context/AuthContext';

// Pages
import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import Explore from './pages/Explore';
import PublicProfile from './pages/PublicProfile';
import WorkerDashboard from './pages/WorkerDashboard';
import HRDashboard from './pages/HRDashboard';

// Components
import Navbar from './components/Navbar';

// Route Guards
const WorkerRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex justify-center items-center font-semibold text-slate-600">Loading...</div>;
  if (!user || user.role !== 'worker') return <Navigate to="/login" replace />;
  return children;
};

const HRRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex justify-center items-center font-semibold text-slate-600">Loading...</div>;
  if (!user || user.role !== 'hr') return <Navigate to="/login" replace />;
  return children;
};

const RedirectIfAuthenticated = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="min-h-screen flex justify-center items-center font-semibold text-slate-600">Loading...</div>;
  
  if (user) {
    if (user.role === 'worker') return <Navigate to="/worker-dashboard" replace />;
    if (user.role === 'hr') return <Navigate to="/hr-dashboard" replace />;
  }
  return children;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="flex flex-col min-h-screen bg-[#F8FAFC]">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Landing />} />
              <Route path="/explore" element={<Explore />} />
              <Route path="/profile/:id" element={<PublicProfile />} />

              {/* Guest Only Routes */}
              <Route path="/login" element={<RedirectIfAuthenticated><Login /></RedirectIfAuthenticated>} />
              <Route path="/register" element={<RedirectIfAuthenticated><Register /></RedirectIfAuthenticated>} />

              {/* Protected Routes */}
              <Route 
                path="/worker-dashboard" 
                element={
                  <WorkerRoute>
                    <WorkerDashboard />
                  </WorkerRoute>
                } 
              />
              <Route 
                path="/hr-dashboard" 
                element={
                  <HRRoute>
                    <HRDashboard />
                  </HRRoute>
                } 
              />

              {/* Fallback */}
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Toaster position="top-right" reverseOrder={false} />
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
