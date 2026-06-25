import React, { useState, useEffect } from 'react';
import { publicAPI } from '../services/api';
import WorkerCard from '../components/WorkerCard';
import { Search, Loader2 } from 'lucide-react';

const Explore = () => {
  const [workers, setWorkers] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch workers from API
  const fetchWorkers = async (searchQuery = '') => {
    setLoading(true);
    try {
      const response = await publicAPI.getExplore(searchQuery);
      setWorkers(response.data);
    } catch (err) {
      console.error('Error fetching explore page data:', err);
    } finally {
      setLoading(false);
    }
  };

  // Trigger search on component mount or search query change
  useEffect(() => {
    const delayDebounceFn = setTimeout(() => {
      fetchWorkers(search);
    }, 300); // Debounce search calls by 300ms

    return () => clearTimeout(delayDebounceFn);
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-fadeIn">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">
            Explore Talent
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Browse and verify registered employee rating profiles.
          </p>
        </div>
      </div>

      {/* Search Bar with focus glow */}
      <div className="relative max-w-xl mb-10 group">
        <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 group-focus-within:text-blue-500 transition-colors">
          <Search className="h-5 w-5" />
        </div>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search workers by name or skill (e.g. Alice, React)..."
          className="pl-12 pr-4 py-3.5 block w-full rounded-2xl border border-slate-200 bg-white text-slate-800 placeholder-slate-400 shadow-sm focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 focus:shadow-md transition-all duration-200 text-sm"
        />
      </div>

      {/* Grid Content */}
      {loading ? (
        <div className="flex flex-col justify-center items-center py-20">
          <Loader2 className="h-10 w-10 text-blue-500 animate-spin" />
          <p className="mt-4 text-sm font-semibold text-slate-500">Loading talent list...</p>
        </div>
      ) : (
        <>
          {workers.length === 0 ? (
            <div className="text-center py-20 bg-white rounded-2xl border border-slate-100/80 shadow-sm animate-fadeInUp">
              <p className="text-slate-500 font-bold text-lg">No workers found</p>
              <p className="text-slate-400 text-sm mt-1">
                Try adjusting your search terms or keywords.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {workers.map((worker, index) => (
                <div
                  key={worker._id}
                  className="animate-fadeInUp opacity-0"
                  style={{
                    animationDelay: `${index * 50}ms`,
                    animationFillMode: 'forwards',
                  }}
                >
                  <WorkerCard worker={worker} />
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default Explore;
