import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const LoginPage = () => {
  return (
    <div className="container mx-auto px-4 py-16 flex justify-center items-center min-h-[80vh]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass p-10 rounded-3xl w-full max-w-md border border-slate-700/50 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-cyan-500/20 rounded-bl-full pointer-events-none -mr-10 -mt-10 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-purple-500/20 rounded-tr-full pointer-events-none -ml-10 -mb-10 blur-3xl"></div>

        <h2 className="text-3xl font-bold mb-2 text-center text-white">Welcome Back</h2>
        <p className="text-slate-400 text-center mb-8">Sign in to continue to your account</p>
        
        <form className="space-y-5 relative z-10">
          <div>
            <label className="block text-slate-300 mb-2 font-medium">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" 
            />
          </div>
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-slate-300 font-medium">Password</label>
              <Link to="#" className="text-xs text-cyan-400 hover:text-cyan-300">Forgot Password?</Link>
            </div>
            <input 
              type="password" 
              placeholder="••••••••"
              className="w-full bg-slate-900/50 border border-slate-700 rounded-xl px-4 py-3 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-all" 
            />
          </div>
          
          <button type="submit" className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl mt-4 shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5">
            Sign In
          </button>
        </form>

        <p className="text-center text-slate-400 mt-8 relative z-10">
          Don't have an account? <Link to="/register" className="text-cyan-400 hover:text-cyan-300 font-semibold">Sign Up</Link>
        </p>
      </motion.div>
    </div>
  );
};

export default LoginPage;
