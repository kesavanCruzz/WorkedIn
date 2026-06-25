import React from 'react';
import { Link } from 'react-router-dom';
import StarRating from './StarRating';

const WorkerCard = ({ worker }) => {
  const { _id, name, role, skills, isOpenToWork, avgRating, ratingCount } = worker;

  // Get initials for profile placeholder
  const getInitials = (fullName) => {
    return fullName
      .split(' ')
      .map((n) => n[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-100/80 hover:shadow-xl hover:-translate-y-1.5 transition-all duration-300 overflow-hidden flex flex-col h-full group">
      {/* Header card decor - zooming gradient on hover */}
      <div className="h-1.5 bg-gradient-to-r from-blue-500 to-indigo-500 transform origin-left transition-transform duration-300 group-hover:scale-x-105"></div>
      
      <div className="p-6 flex-grow flex flex-col justify-between">
        <div>
          {/* Avatar and Name/Role */}
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3.5">
              <div className="h-12 w-12 rounded-2xl bg-blue-50 text-blue-600 font-black flex items-center justify-center text-lg shadow-inner group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {getInitials(name)}
              </div>
              <div>
                <h3 className="font-bold text-slate-800 text-lg leading-snug group-hover:text-blue-600 transition-colors duration-200">{name}</h3>
                <span className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-md text-[11px] font-bold tracking-wide uppercase ${
                  role === 'employee' 
                    ? 'bg-blue-50 text-blue-700 border border-blue-100' 
                    : 'bg-emerald-50 text-emerald-700 border border-emerald-100'
                }`}>
                  {role === 'employee' ? 'Employee' : 'Intern'}
                </span>
              </div>
            </div>

            {isOpenToWork && (
              <span className="flex items-center space-x-1 bg-green-50 text-green-700 border border-green-200/80 px-2.5 py-0.5 rounded-full text-xs font-bold shadow-sm animate-glow">
                <span className="h-1.5 w-1.5 bg-green-500 rounded-full"></span>
                <span>Open</span>
              </span>
            )}
          </div>

          {/* Rating */}
          <div className="mt-4 flex items-center space-x-2 bg-slate-50/70 p-2 rounded-xl border border-slate-100">
            <StarRating rating={avgRating} />
            <span className="text-sm font-bold text-slate-700">{avgRating > 0 ? avgRating : 'N/A'}</span>
            <span className="text-xs text-slate-400">
              ({ratingCount} {ratingCount === 1 ? 'rating' : 'ratings'})
            </span>
          </div>

          {/* Skills */}
          <div className="mt-5">
            <p className="text-[10px] font-bold text-slate-400 tracking-wider uppercase mb-2">Skills</p>
            <div className="flex flex-wrap gap-1.5">
              {skills && skills.length > 0 ? (
                skills.slice(0, 4).map((skill, index) => (
                  <span
                    key={index}
                    className="bg-slate-100 text-slate-600 px-2.5 py-1 rounded-lg text-xs font-semibold hover:bg-slate-200 transition-colors cursor-default"
                  >
                    {skill}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-400 italic">No skills listed</span>
              )}
              {skills && skills.length > 4 && (
                <span className="bg-slate-50 text-slate-400 border border-slate-100 px-2.5 py-1 rounded-lg text-xs font-bold">
                  +{skills.length - 4} more
                </span>
              )}
            </div>
          </div>
        </div>

        {/* View Profile CTA - animated state change */}
        <div className="mt-6 pt-4 border-t border-slate-100">
          <Link
            to={`/profile/${_id}`}
            className="w-full inline-flex justify-center items-center bg-blue-50 hover:bg-blue-600 hover:text-white text-blue-600 font-bold py-2.5 px-4 rounded-xl text-sm transition-all duration-200 shadow-sm active:scale-[0.98]"
          >
            View Full Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WorkerCard;
