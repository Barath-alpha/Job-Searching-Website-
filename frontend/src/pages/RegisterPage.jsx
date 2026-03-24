import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const RegisterPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass p-10 rounded-3xl w-full max-w-md border border-slate-700/50 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 left-0 w-32 h-32 bg-purple-500/20 rounded-br-full pointer-events-none -ml-10 -mt-10 blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-tl-full pointer-events-none -mr-10 -mb-10 blur-3xl"></div>

        <h2 className="text-3xl font-bold mb-2 text-center text-white">Create Account</h2>
        <p className="text-slate-400 text-center mb-8">Join our platform today</p>
        
        <form className="space-y-4 relative z-10">
          <div>
            <label className="block text-slate-300 mb-2 font-medium text-sm">Full Name</label>
            <input 
              type="text" 
              placeholder="John Doe"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" 
            />
          </div>
          <div>
            <label className="block text-slate-300 mb-2 font-medium text-sm">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" 
            />
          </div>
          <div>
            <label className="block text-slate-300 mb-2 font-medium text-sm">Password</label>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" 
            />
          </div>
          <div>
            <label className="block text-slate-300 mb-2 font-medium text-sm">Account Type</label>
            <div className="relative">
              <select className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all appearance-none cursor-pointer">
                <option value="candidate">Candidate (Looking for jobs)</option>
                <option value="employer">Employer (Hiring)</option>
              </select>
              <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
              </div>
            </div>
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white font-bold py-3 px-4 rounded-xl mt-6 shadow-lg shadow-purple-500/25 transition-all transform hover:-translate-y-0.5">
            Sign Up
          </button>
        </form>

        <p className="text-center text-slate-400 mt-8 relative z-10">
          Already have an account? <Link to="/login" className="text-purple-400 hover:text-purple-300 font-semibold">Sign In</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default RegisterPage;
