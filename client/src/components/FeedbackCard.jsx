import React from 'react';
import { ThumbsUp, ThumbsDown, HelpCircle, Calendar, Shield } from 'lucide-react';
import StarRating from './StarRating';

const FeedbackCard = ({ rating }) => {
  const { companyName, workerRole, scores, recommendation, feedback, createdAt } = rating;

  // Format date
  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  // Get average score for this individual rating
  const getRatingAverage = () => {
    if (!scores) return 0;
    const sum = Object.values(scores).reduce((a, b) => a + b, 0);
    return Number((sum / 6).toFixed(1));
  };

  // Recommendation Badge Helper
  const getRecommendationBadge = () => {
    switch (recommendation) {
      case 'recommend':
        return (
          <span className="inline-flex items-center space-x-1.5 bg-emerald-50 text-emerald-700 border border-emerald-100 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            <ThumbsUp className="h-3.5 w-3.5" />
            <span>Recommends</span>
          </span>
        );
      case 'not_recommend':
        return (
          <span className="inline-flex items-center space-x-1.5 bg-rose-50 text-rose-700 border border-rose-100 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            <ThumbsDown className="h-3.5 w-3.5 text-rose-500" />
            <span>Not Recommend</span>
          </span>
        );
      case 'neutral':
      default:
        return (
          <span className="inline-flex items-center space-x-1.5 bg-amber-50 text-amber-700 border border-amber-100 px-3 py-1 rounded-full text-xs font-bold shadow-sm">
            <HelpCircle className="h-3.5 w-3.5 text-amber-500" />
            <span>Neutral</span>
          </span>
        );
    }
  };

  // Humanize rating category names
  const categoryLabels = {
    communication: 'Communication',
    teamwork: 'Teamwork',
    punctuality: 'Punctuality',
    leadership: 'Leadership',
    problemSolving: 'Problem Solving',
    workQuality: 'Work Quality',
  };

  return (
    <div className="bg-white border border-slate-100/80 rounded-2xl p-6 shadow-sm hover:shadow-md transition-all duration-200">
      {/* Top Section */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 pb-4 border-b border-slate-100">
        <div className="flex items-center space-x-3">
          <div className="h-10 w-10 rounded-xl bg-slate-900 text-white flex items-center justify-center font-bold shadow-md select-none">
            {companyName.slice(0, 2).toUpperCase()}
          </div>
          <div>
            <h4 className="font-extrabold text-slate-800 leading-snug">{companyName}</h4>
            <div className="flex items-center space-x-2 mt-0.5">
              <span className="text-[11px] text-slate-400 font-semibold inline-flex items-center">
                <Calendar className="h-3 w-3 mr-1" />
                {formatDate(createdAt)}
              </span>
              <span className="h-1 w-1 bg-slate-300 rounded-full"></span>
              <span className="text-[11px] font-bold text-slate-500 uppercase tracking-wider inline-flex items-center">
                <Shield className="h-3 w-3 mr-1 text-slate-400" />
                {workerRole}
              </span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center space-x-3.5 self-start sm:self-auto">
          <div className="flex items-center space-x-2 bg-slate-50 border border-slate-150 px-2.5 py-1 rounded-lg">
            <span className="text-xs font-bold text-slate-500 uppercase">Avg:</span>
            <span className="text-sm font-black text-slate-800">
              {getRatingAverage()}
            </span>
          </div>
          {getRecommendationBadge()}
        </div>
      </div>

      {/* Written Feedback */}
      <div className="my-5 bg-blue-50/20 p-4 rounded-xl border border-blue-50/50">
        <p className="text-slate-700 text-sm italic leading-relaxed">
          "{feedback}"
        </p>
      </div>

      {/* Score Grid Breakdown */}
      <div className="bg-slate-50/70 border border-slate-100 rounded-xl p-4">
        <h5 className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-3 select-none">Competency Breakdown</h5>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {scores &&
            Object.entries(scores).map(([category, score]) => (
              <div key={category} className="flex flex-col bg-white border border-slate-100 p-2.5 rounded-xl shadow-inner">
                <span className="text-[11px] text-slate-500 font-bold tracking-tight">{categoryLabels[category]}</span>
                <div className="flex items-center justify-between mt-1">
                  <StarRating rating={score} />
                  <span className="text-xs font-black text-slate-800">{score}</span>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
};

export default FeedbackCard;
