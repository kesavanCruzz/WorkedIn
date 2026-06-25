import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Search, Users, Award, ChevronRight, Check } from 'lucide-react';

const Landing = () => {
  return (
    <div className="bg-gradient-to-b from-slate-50 via-white to-slate-50 min-h-[calc(100vh-4rem)] flex flex-col justify-between grid-bg relative overflow-hidden">
      {/* Background glowing blobs */}
      <div className="absolute top-1/4 left-1/10 w-96 h-96 bg-blue-400/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/10 w-96 h-96 bg-indigo-400/10 rounded-full blur-3xl -z-10 pointer-events-none"></div>

      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 text-center flex-grow flex flex-col justify-center relative">
        <div className="inline-flex items-center space-x-2 bg-blue-50 text-blue-700 border border-blue-100 px-4 py-1.5 rounded-full text-xs font-bold mb-8 self-center animate-fadeIn shadow-sm select-none">
          <ShieldCheck className="h-4 w-4 text-blue-500 animate-pulse" />
          <span>Professional Trust Registry</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-none animate-fadeInUp">
          Verify Talent with <br className="hidden sm:inline" />
          <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 bg-clip-text text-transparent">
            Transparent Reviews
          </span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-base sm:text-lg text-slate-500 font-medium leading-relaxed animate-fadeInUp delay-100">
          WorkedIn is a decentralized, secure registry enabling HR teams to rate, verify, and document workplace performance history transparently.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4 animate-fadeInUp delay-200 w-full max-w-md mx-auto sm:max-w-none">
          <Link
            to="/explore"
            className="w-full sm:w-auto inline-flex justify-center items-center bg-blue-600 hover:bg-blue-500 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-blue-500/20 transition-all duration-200 active:scale-95 text-base group"
          >
            <span>Browse Workers</span>
            <ChevronRight className="h-5 w-5 ml-1 transform group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link
            to="/register"
            className="w-full sm:w-auto inline-flex justify-center items-center bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 font-bold px-8 py-4 rounded-xl shadow-sm transition-all duration-200 active:scale-95 text-base"
          >
            Get Started
          </Link>
        </div>

        {/* Feature Cards Grid */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto animate-fadeInUp delay-300">
          {/* Card 1 */}
          <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-5 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Search className="h-6 w-6" />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">Public Search</h3>
            <p className="text-slate-500 text-sm mt-2.5 leading-relaxed">
              Verify candidates by name or skill sets instantly. Access their consolidated average reviews and ratings.
            </p>
          </div>

          {/* Card 2 */}
          <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="h-12 w-12 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center mb-5 group-hover:bg-emerald-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Users className="h-6 w-6" />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">HR Endorsements</h3>
            <p className="text-slate-500 text-sm mt-2.5 leading-relaxed">
              Enable verified HR managers to submit reviews across 6 distinct competencies, ensuring review integrity.
            </p>
          </div>

          {/* Card 3 */}
          <div className="bg-white rounded-2xl border border-slate-100/80 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-left group">
            <div className="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5 group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300 shadow-sm">
              <Award className="h-6 w-6" />
            </div>
            <h3 className="font-extrabold text-slate-800 text-lg">Trust Shield</h3>
            <p className="text-slate-500 text-sm mt-2.5 leading-relaxed">
              Each rating is cryptographically signed and tied directly to registered company managers to stop review fraud.
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 text-center text-xs text-slate-400 select-none">
        <div className="max-w-7xl mx-auto px-4">
          <p>© {new Date().getFullYear()} WorkedIn. All rights reserved. Elevined Talent Verification.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
