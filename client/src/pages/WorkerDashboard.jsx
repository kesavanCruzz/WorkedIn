import React, { useState, useEffect, useContext } from 'react';
import { workerAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import FeedbackCard from '../components/FeedbackCard';
import StarRating from '../components/StarRating';
import { toast } from 'react-hot-toast';
import { ToggleLeft, ToggleRight, Save, Edit3, Loader2 } from 'lucide-react';

const WorkerDashboard = () => {
  const { updateUser } = useContext(AuthContext);
  const [dashboardData, setDashboardData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [saving, setSaving] = useState(false);

  // Edit form state
  const [editFormData, setEditFormData] = useState({
    bio: '',
    skills: '',
    isOpenToWork: true,
  });

  const fetchDashboard = async () => {
    setLoading(true);
    try {
      const response = await workerAPI.getDashboard();
      setDashboardData(response.data);
      
      // Initialize edit form data
      setEditFormData({
        bio: response.data.worker.bio || '',
        skills: response.data.worker.skills?.join(', ') || '',
        isOpenToWork: response.data.worker.isOpenToWork ?? true,
      });
    } catch (err) {
      console.error('Error fetching worker dashboard:', err);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleEditChange = (e) => {
    const { name, value, type, checked } = e.target;
    setEditFormData({
      ...editFormData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const response = await workerAPI.updateProfile(editFormData);
      
      // Update global AuthContext user details
      updateUser(response.data.worker);
      
      // Refresh dashboard view
      setDashboardData((prev) => ({
        ...prev,
        worker: response.data.worker,
      }));

      toast.success('Profile updated successfully!');
      setEditMode(false);
    } catch (err) {
      console.error(err);
      toast.error('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[calc(100vh-4rem)] flex flex-col justify-center items-center">
        <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
        <p className="mt-4 text-sm font-medium text-slate-500">Loading your dashboard...</p>
      </div>
    );
  }

  const { worker, ratings } = dashboardData;

  // Calculate category average scores
  const averageScores = {
    communication: 0,
    teamwork: 0,
    punctuality: 0,
    leadership: 0,
    problemSolving: 0,
    workQuality: 0,
  };

  if (ratings?.length > 0) {
    ratings.forEach((r) => {
      averageScores.communication += r.scores.communication;
      averageScores.teamwork += r.scores.teamwork;
      averageScores.punctuality += r.scores.punctuality;
      averageScores.leadership += r.scores.leadership;
      averageScores.problemSolving += r.scores.problemSolving;
      averageScores.workQuality += r.scores.workQuality;
    });

    Object.keys(averageScores).forEach((key) => {
      averageScores[key] = Number((averageScores[key] / ratings.length).toFixed(1));
    });
  }

  const overallAvg = ratings?.length > 0
    ? Number((Object.values(averageScores).reduce((a, b) => a + b, 0) / 6).toFixed(1))
    : 0;

  const categoryLabels = {
    communication: 'Communication',
    teamwork: 'Teamwork',
    punctuality: 'Punctuality',
    leadership: 'Leadership',
    problemSolving: 'Problem Solving',
    workQuality: 'Work Quality',
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      {/* Welcome Header */}
      <div className="mb-10 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-2xl p-8 shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full blur-2xl"></div>
        <div className="relative">
          <h1 className="text-3xl font-black tracking-tight">
            Welcome back, {worker.name}!
          </h1>
          <p className="text-sm text-blue-100 font-semibold mt-1.5 max-w-2xl">
            Review your ratings, read verified company feedbacks, and modify your availability statuses.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Visual Scores & Performance */}
        <div className="lg:col-span-1 space-y-6 animate-fadeInUp">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight pb-4 border-b border-slate-100 mb-6 select-none">
              Average Competency
            </h3>
            
            {ratings?.length > 0 ? (
              <div className="space-y-5">
                {/* Overall big rating */}
                <div className="text-center bg-slate-50/70 p-4 rounded-xl border border-slate-100 mb-6">
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Overall Rating</span>
                  <span className="block text-4xl font-black text-slate-800 mt-1">{overallAvg} / 5</span>
                  <div className="flex justify-center mt-2 animate-pulseSlow">
                    <StarRating rating={overallAvg} size="md" />
                  </div>
                </div>

                {/* Progress bars list */}
                {Object.entries(averageScores).map(([key, score]) => (
                  <div key={key} className="space-y-1.5">
                    <div className="flex justify-between items-center text-xs font-bold">
                      <span className="text-slate-500">{categoryLabels[key]}</span>
                      <span className="text-slate-800 font-extrabold">{score} / 5</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-full rounded-full transition-all duration-300"
                        style={{ width: `${(score / 5) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-slate-50/70 rounded-2xl border border-dashed border-slate-200">
                <p className="text-slate-400 text-sm italic px-4 leading-relaxed">
                  No ratings received yet. Once HR submits feedback, your competency breakdown will appear here.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Edit Profile Panel & Feedback List */}
        <div className="lg:col-span-2 space-y-6">
          {/* Profile Details Card / Update Form */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 animate-fadeInUp delay-100">
            <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
              <h3 className="text-lg font-bold text-slate-900 tracking-tight select-none">Profile Settings</h3>
              {!editMode && (
                <button
                  onClick={() => setEditMode(true)}
                  className="flex items-center space-x-1.5 text-blue-600 hover:text-blue-500 text-sm font-bold transition-colors"
                >
                  <Edit3 className="h-4 w-4" />
                  <span>Edit Profile</span>
                </button>
              )}
            </div>

            {editMode ? (
              <form onSubmit={handleSave} className="space-y-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                    Profile Bio
                  </label>
                  <textarea
                    name="bio"
                    value={editFormData.bio}
                    onChange={handleEditChange}
                    rows="3"
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Briefly state your qualifications or professional background..."
                  ></textarea>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1">
                    Skills (comma separated)
                  </label>
                  <input
                    type="text"
                    name="skills"
                    value={editFormData.skills}
                    onChange={handleEditChange}
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 px-3 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="React, Node.js, Python, Git"
                  />
                </div>

                <div className="flex items-center justify-between bg-slate-50/70 border border-slate-100 rounded-xl p-4">
                  <div>
                    <h4 className="text-sm font-bold text-slate-800">Open to Work</h4>
                    <p className="text-xs text-slate-400 font-semibold mt-0.5">Show a badge indicating you are currently seeking job opportunities.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setEditFormData(prev => ({ ...prev, isOpenToWork: !prev.isOpenToWork }))}
                    className="text-blue-600 hover:text-blue-500 transition-colors"
                  >
                    {editFormData.isOpenToWork ? (
                      <ToggleRight className="h-9 w-9 text-blue-600" />
                    ) : (
                      <ToggleLeft className="h-9 w-9 text-slate-400" />
                    )}
                  </button>
                </div>

                <div className="flex justify-end space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setEditMode(false);
                      // Reset form
                      setEditFormData({
                        bio: worker.bio || '',
                        skills: worker.skills?.join(', ') || '',
                        isOpenToWork: worker.isOpenToWork ?? true,
                      });
                    }}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-bold transition duration-150"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm transition duration-150 flex items-center space-x-1.5 active:scale-95"
                  >
                    <Save className="h-4 w-4" />
                    <span>{saving ? 'Saving...' : 'Save Changes'}</span>
                  </button>
                </div>
              </form>
            ) : (
              /* Overview overview */
              <div className="space-y-5">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">Status</h4>
                  <div className="flex items-center">
                    {worker.isOpenToWork ? (
                      <span className="inline-flex items-center space-x-1 bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded-full text-xs font-bold shadow-sm animate-glow">
                        <span className="h-1.5 w-1.5 bg-green-500 rounded-full animate-ping"></span>
                        <span>Open to Work</span>
                      </span>
                    ) : (
                      <span className="inline-flex items-center bg-slate-100 text-slate-500 border border-slate-200 px-3 py-1 rounded-full text-xs font-bold select-none">
                        <span>Not Open to Work</span>
                      </span>
                    )}
                  </div>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 select-none">Bio</h4>
                  <p className="text-sm text-slate-700 italic leading-relaxed">
                    {worker.bio ? `"${worker.bio}"` : 'No bio summary provided. Click "Edit Profile" to write one.'}
                  </p>
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-2 select-none">Skills</h4>
                  <div className="flex flex-wrap gap-1.5">
                    {worker.skills && worker.skills.length > 0 ? (
                      worker.skills.map((skill, index) => (
                        <span key={index} className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors">
                          {skill}
                        </span>
                      ))
                    ) : (
                      <span className="text-xs text-slate-400 italic">No skills listed yet. Add skills so employers can find you!</span>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Feedback/Reviews feed */}
          <div className="space-y-4 animate-fadeInUp delay-200">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight">Feedback Reviews</h3>
            
            {ratings?.length === 0 ? (
              <div className="bg-white border border-slate-100 rounded-xl p-8 shadow-sm text-center">
                <p className="text-slate-400 text-sm italic">You have not received any feedback ratings yet.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {ratings?.map((rating) => (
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

export default WorkerDashboard;
