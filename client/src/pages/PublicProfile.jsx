import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { publicAPI } from '../services/api';
import FeedbackCard from '../components/FeedbackCard';
import StarRating from '../components/StarRating';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { ArrowLeft, CheckCircle2, Loader2, Calendar, ShieldCheck, Cpu } from 'lucide-react';

const PublicProfile = () => {
  const { id } = useParams();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await publicAPI.getProfile(id);
        setProfile(response.data);
      } catch (err) {
        console.error('Error fetching public profile:', err);
        setError('Failed to load employee profile');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center">
        <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
        <p className="mt-4 text-sm font-medium text-slate-500">Loading worker profile...</p>
      </div>
    );
  }

  if (error || !profile) {
    return (
      <div className="max-w-md mx-auto mt-20 text-center bg-white p-8 rounded-2xl shadow-sm border border-slate-100 animate-fadeInUp">
        <p className="text-red-500 font-bold">{error || 'Worker not found'}</p>
        <Link to="/explore" className="mt-4 inline-flex items-center text-sm font-semibold text-blue-600 hover:text-blue-500">
          <ArrowLeft className="h-4 w-4 mr-1" />
          <span>Back to Explore</span>
        </Link>
      </div>
    );
  }

  const { worker, ratings, averageScores, overallAvg } = profile;

  // Format Recharts data
  const chartData = [
    { name: 'Comm', score: averageScores?.communication || 0 },
    { name: 'Team', score: averageScores?.teamwork || 0 },
    { name: 'Punct', score: averageScores?.punctuality || 0 },
    { name: 'Lead', score: averageScores?.leadership || 0 },
    { name: 'Problem', score: averageScores?.problemSolving || 0 },
    { name: 'Quality', score: averageScores?.workQuality || 0 },
  ];

  // Helper for name initials
  const getInitials = (fullName) => {
    return fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      {/* Back Button */}
      <Link
        to="/explore"
        className="inline-flex items-center text-sm font-bold text-slate-500 hover:text-slate-800 mb-6 transition-colors duration-150"
      >
        <ArrowLeft className="h-4 w-4 mr-1.5" />
        <span>Back to Explore</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Worker Info Card */}
        <div className="lg:col-span-1 space-y-6 animate-fadeInUp">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80">
            {/* Header / Avatar */}
            <div className="flex flex-col items-center text-center pb-6 border-b border-slate-100">
              <div className="h-20 w-20 rounded-2xl bg-blue-100 text-blue-600 font-black flex items-center justify-center text-3xl shadow-inner mb-4 animate-pulseSlow">
                {getInitials(worker.name)}
              </div>
              <h2 className="text-2xl font-black text-slate-900 tracking-tight leading-snug">{worker.name}</h2>
              
              <div className="flex flex-wrap items-center justify-center gap-2 mt-2.5">
                <span className={`inline-flex items-center px-3 py-0.5 rounded-md text-[11px] font-bold tracking-wide uppercase border ${
                  worker.role === 'employee' 
                    ? 'bg-blue-50 text-blue-700 border-blue-100' 
                    : 'bg-emerald-50 text-emerald-700 border-emerald-100'
                }`}>
                  {worker.role === 'employee' ? 'Employee' : 'Intern'}
                </span>
                
                {worker.isOpenToWork && (
                  <span className="inline-flex items-center space-x-1 bg-green-50 text-green-700 border border-green-200/80 px-2.5 py-0.5 rounded-full text-xs font-bold animate-glow">
                    <span className="h-1.5 w-1.5 bg-green-500 rounded-full"></span>
                    <span>Open to Work</span>
                  </span>
                )}
              </div>
            </div>

            {/* General Rating Summary */}
            <div className="py-6 border-b border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider block mb-2 select-none">Overall Score</span>
              <div className="flex flex-col items-center bg-slate-50/70 p-4 rounded-xl border border-slate-100">
                <span className="text-4xl font-black text-slate-800">{overallAvg > 0 ? overallAvg : 'N/A'}</span>
                {overallAvg > 0 ? (
                  <div className="mt-2.5 flex flex-col items-center">
                    <StarRating rating={overallAvg} size="md" />
                    <span className="text-xs text-slate-400 font-medium mt-1">Based on {ratings.length} reviews</span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-400 font-medium mt-1">No reviews yet</span>
                )}
              </div>
            </div>

            {/* Profile Bio */}
            <div className="py-6 border-b border-slate-100">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 select-none">About</h3>
              <p className="text-sm text-slate-600 leading-relaxed italic">
                {worker.bio ? `"${worker.bio}"` : 'No professional summary provided.'}
              </p>
            </div>

            {/* Skills */}
            <div className="pt-6">
              <h3 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3 select-none">Skills</h3>
              <div className="flex flex-wrap gap-1.5">
                {worker.skills && worker.skills.length > 0 ? (
                  worker.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors"
                    >
                      {skill}
                    </span>
                  ))
                ) : (
                  <span className="text-xs text-slate-400 italic">No skills listed</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Score Charts & Feedback List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Competency Chart Panel */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 animate-fadeInUp delay-100">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight mb-4">Competency Radar Scores</h3>
            {ratings.length > 0 ? (
              <div className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData} margin={{ top: 20, right: 10, left: -20, bottom: 0 }}>
                    {/* SVG linear gradient definitions */}
                    <defs>
                      <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3B82F6" stopOpacity={0.95}/>
                        <stop offset="95%" stopColor="#6366F1" stopOpacity={0.7}/>
                      </linearGradient>
                    </defs>
                    <XAxis dataKey="name" tick={{ fill: '#64748B', fontSize: 12, fontWeight: 500 }} />
                    <YAxis domain={[0, 5]} tickCount={6} tick={{ fill: '#64748B', fontSize: 12 }} />
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#0F172A', borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                      labelStyle={{ color: '#F8FAFC', fontWeight: 'bold' }}
                      itemStyle={{ color: '#3B82F6', fontWeight: 'bold' }}
                    />
                    <Bar dataKey="score" fill="url(#barGradient)" radius={[6, 6, 0, 0]} maxBarSize={48} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            ) : (
              <div className="h-[200px] flex items-center justify-center bg-slate-50/70 rounded-xl border border-dashed border-slate-200">
                <span className="text-slate-400 text-sm italic">Add feedback reviews to display competency chart</span>
              </div>
            )}
          </div>

          {/* Feedback/Reviews List */}
          <div className="space-y-4 animate-fadeInUp delay-200">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Employer Endorsements</h3>
            
            {ratings.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm text-center">
                <p className="text-slate-400 text-sm italic">No reviews submitted yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {ratings.map((rating) => (
                  <FeedbackCard key={rating._id} rating={rating} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PublicProfile;
