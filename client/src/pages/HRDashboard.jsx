import React, { useState, useEffect, useContext } from 'react';
import { hrAPI } from '../services/api';
import { AuthContext } from '../context/AuthContext';
import { toast } from 'react-hot-toast';
import StarRating from '../components/StarRating';
import { Search, Plus, Send, X, ThumbsUp, ThumbsDown, HelpCircle, Loader2 } from 'lucide-react';

const HRDashboard = () => {
  const { user } = useContext(AuthContext);
  
  // States
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState(null);
  const [ratingsHistory, setRatingsHistory] = useState([]);
  const [loadingHistory, setLoadingHistory] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  // Rating Form State
  const initialFormState = {
    scores: {
      communication: 3,
      teamwork: 3,
      punctuality: 3,
      leadership: 3,
      problemSolving: 3,
      workQuality: 3,
    },
    recommendation: 'recommend',
    feedback: '',
  };
  const [ratingFormData, setRatingFormData] = useState(initialFormState);

  // Fetch HR rating history on load
  const fetchHistory = async () => {
    try {
      const response = await hrAPI.getHRRatings();
      setRatingsHistory(response.data);
    } catch (err) {
      console.error('Error fetching HR ratings history:', err);
      toast.error('Failed to load rating history');
    } finally {
      setLoadingHistory(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  // Search Worker
  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!searchQuery.trim()) {
      return setSearchResults([]);
    }
    
    setSearching(true);
    try {
      const response = await hrAPI.searchWorkers(searchQuery);
      setSearchResults(response.data);
      if (response.data.length === 0) {
        toast.error('No workers found matching that name');
      }
    } catch (err) {
      console.error('Error searching workers:', err);
      toast.error('Search failed');
    } finally {
      setSearching(false);
    }
  };

  // Live search debouncer
  useEffect(() => {
    const delayDebounce = setTimeout(() => {
      if (searchQuery.trim()) {
        handleSearch();
      } else {
        setSearchResults([]);
      }
    }, 400);

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  const handleScoreChange = (category, value) => {
    setRatingFormData({
      ...ratingFormData,
      scores: {
        ...ratingFormData.scores,
        [category]: Number(value),
      },
    });
  };

  const handleFormChange = (e) => {
    setRatingFormData({
      ...ratingFormData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRateSubmit = async (e) => {
    e.preventDefault();
    if (!ratingFormData.feedback.trim()) {
      return toast.error('Feedback comments are required');
    }

    setSubmitting(true);
    try {
      await hrAPI.rateWorker(selectedWorker._id, ratingFormData);
      toast.success(`Rating for ${selectedWorker.name} submitted successfully!`);
      
      // Reset form
      setRatingFormData(initialFormState);
      setSelectedWorker(null);
      setSearchQuery('');
      setSearchResults([]);
      
      // Refresh history
      fetchHistory();
    } catch (err) {
      console.error(err);
      const errMsg = err.response?.data?.message || 'Failed to submit rating';
      toast.error(errMsg);
    } finally {
      setSubmitting(false);
    }
  };

  // Recommendation Badge Helper
  const getRecommendationBadge = (rec) => {
    switch (rec) {
      case 'recommend':
        return (
          <span className="inline-flex items-center space-x-1 bg-emerald-50 text-emerald-700 border border-emerald-100 px-2 py-0.5 rounded text-[10px] font-bold">
            <ThumbsUp className="h-3 w-3" />
            <span>Recommend</span>
          </span>
        );
      case 'not_recommend':
        return (
          <span className="inline-flex items-center space-x-1 bg-rose-50 text-rose-700 border border-rose-100 px-2 py-0.5 rounded text-[10px] font-bold">
            <ThumbsDown className="h-3 w-3 text-rose-500" />
            <span>Not Recommend</span>
          </span>
        );
      case 'neutral':
      default:
        return (
          <span className="inline-flex items-center space-x-1 bg-amber-50 text-amber-700 border border-amber-100 px-2 py-0.5 rounded text-[10px] font-bold">
            <HelpCircle className="h-3 w-3 text-amber-500" />
            <span>Neutral</span>
          </span>
        );
    }
  };

  // Score Avg Helper
  const getAverageScore = (scores) => {
    if (!scores) return 0;
    const sum = Object.values(scores).reduce((a, b) => a + b, 0);
    return Number((sum / 6).toFixed(1));
  };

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
      {/* Header */}
      <div className="mb-10 bg-slate-900 text-white rounded-2xl p-8 shadow-md relative overflow-hidden">
        <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        <div className="relative">
          <h1 className="text-3xl font-black tracking-tight">
            WorkedIn Dashboard: {user?.companyName}
          </h1>
          <p className="text-sm text-slate-400 font-semibold mt-1.5 max-w-2xl">
            Search employee profiles, submit verified evaluations, and review your historical ratings submissions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Columns (Rating Flow) */}
        <div className="lg:col-span-2 space-y-6">
          {selectedWorker ? (
            /* Submit Rating Form */
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 animate-fadeInUp">
              <div className="flex justify-between items-center pb-4 border-b border-slate-100 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">
                    Rate Employee: {selectedWorker.name}
                  </h3>
                  <span className="inline-flex px-2 py-0.5 mt-1 rounded-md text-[10px] font-bold tracking-wide uppercase bg-slate-100 border border-slate-200 text-slate-600">
                    Role: {selectedWorker.role}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedWorker(null)}
                  className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <form onSubmit={handleRateSubmit} className="space-y-6">
                {/* 6 Category Sliders */}
                <div>
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-4 select-none">
                    Score Competencies (1-5)
                  </h4>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {Object.keys(ratingFormData.scores).map((cat) => (
                      <div key={cat} className="space-y-2 bg-slate-50/70 p-3.5 rounded-xl border border-slate-100 shadow-sm">
                        <div className="flex justify-between text-xs font-bold text-slate-700">
                          <span>{categoryLabels[cat]}</span>
                          <span className="text-blue-600 font-extrabold">{ratingFormData.scores[cat]} / 5</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="5"
                          step="1"
                          value={ratingFormData.scores[cat]}
                          onChange={(e) => handleScoreChange(cat, e.target.value)}
                          className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                        />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recommendation */}
                <div>
                  <label htmlFor="recommendation" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                    Work Recommendation
                  </label>
                  <select
                    id="recommendation"
                    name="recommendation"
                    value={ratingFormData.recommendation}
                    onChange={handleFormChange}
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 text-sm focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                  >
                    <option value="recommend">Recommend for future jobs</option>
                    <option value="neutral">Neutral recommendation</option>
                    <option value="not_recommend">Do not recommend</option>
                  </select>
                </div>

                {/* Feedback Comment */}
                <div>
                  <label htmlFor="feedback" className="block text-xs font-bold text-slate-500 uppercase tracking-wide mb-1 select-none">
                    Written Feedback Comments <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="feedback"
                    name="feedback"
                    rows="4"
                    required
                    value={ratingFormData.feedback}
                    onChange={handleFormChange}
                    className="block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-3 px-3.5 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    placeholder="Provide detailed feedback on project performance, work ethic, and reliability..."
                  ></textarea>
                </div>

                {/* Submit Buttons */}
                <div className="flex justify-end space-x-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedWorker(null)}
                    className="bg-slate-100 hover:bg-slate-200 text-slate-700 px-4 py-2.5 rounded-lg text-sm font-bold transition duration-150"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-lg text-sm font-bold shadow-sm transition duration-150 flex items-center space-x-1.5 active:scale-95"
                  >
                    <Send className="h-4 w-4" />
                    <span>{submitting ? 'Submitting...' : 'Submit Rating'}</span>
                  </button>
                </div>
              </form>
            </div>
          ) : (
            /* Search Panel */
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 animate-fadeInUp">
              <h3 className="text-lg font-bold text-slate-900 mb-4 select-none">Search Worker to Rate</h3>
              
              {/* Search Form */}
              <form onSubmit={handleSearch} className="flex gap-2">
                <div className="relative flex-grow group">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
                    <Search className="h-5 w-5" />
                  </div>
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-11 pr-4 py-3 block w-full rounded-xl border border-slate-200 bg-slate-50/50 py-2.5 text-sm placeholder-slate-400 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:shadow-md transition-all duration-200"
                    placeholder="Enter worker's full name..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={searching}
                  className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-md transition duration-150 flex items-center active:scale-95"
                >
                  <span>Search</span>
                </button>
              </form>

              {/* Search Results */}
              <div className="mt-6">
                {searching ? (
                  <div className="flex justify-center items-center py-6">
                    <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
                  </div>
                ) : (
                  <>
                    {searchResults.length > 0 && (
                      <div className="border border-slate-100 rounded-xl divide-y divide-slate-100 overflow-hidden shadow-inner bg-slate-50/50">
                        {searchResults.map((worker) => (
                          <div
                            key={worker._id}
                            className="flex items-center justify-between p-4 hover:bg-white hover:shadow-sm transition-all duration-150"
                          >
                            <div>
                              <h4 className="font-bold text-slate-800 leading-snug">{worker.name}</h4>
                              <p className="text-xs text-slate-400 font-semibold uppercase tracking-wider mt-0.5">
                                {worker.role} • {worker.email}
                              </p>
                            </div>
                            <button
                              onClick={() => setSelectedWorker(worker)}
                              className="bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center space-x-1 transition-all duration-200 active:scale-95 shadow-sm"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>Rate</span>
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Submitted History list */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100/80 animate-fadeInUp delay-100">
            <h3 className="text-lg font-bold text-slate-900 tracking-tight pb-4 border-b border-slate-100 mb-6 select-none">
              Submitted Ratings
            </h3>

            {loadingHistory ? (
              <div className="flex justify-center items-center py-8">
                <Loader2 className="h-6 w-6 text-blue-500 animate-spin" />
              </div>
            ) : ratingsHistory.length === 0 ? (
              <p className="text-slate-400 text-sm italic text-center py-6">
                You have not submitted any ratings yet.
              </p>
            ) : (
              <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                {ratingsHistory.map((rating) => (
                  <div
                    key={rating._id}
                    className="border border-slate-100 hover:border-slate-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-150 bg-slate-50/50 space-y-3"
                  >
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="font-extrabold text-slate-800 text-sm leading-snug">
                          {rating.workerId?.name || 'Unknown Worker'}
                        </h4>
                        <span className="text-[10px] font-semibold text-slate-400 block mt-0.5">
                          {new Date(rating.createdAt).toLocaleDateString()}
                        </span>
                      </div>
                      <span className="bg-white border border-slate-200 text-slate-800 px-1.5 py-0.5 rounded text-[10px] font-black shadow-sm">
                        {getAverageScore(rating.scores)} / 5
                      </span>
                    </div>

                    <p className="text-xs text-slate-500 line-clamp-2 italic leading-relaxed">
                      "{rating.feedback}"
                    </p>

                    <div className="flex items-center justify-between pt-2.5 border-t border-slate-150">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wide">
                        {rating.workerRole}
                      </span>
                      {getRecommendationBadge(rating.recommendation)}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HRDashboard;
