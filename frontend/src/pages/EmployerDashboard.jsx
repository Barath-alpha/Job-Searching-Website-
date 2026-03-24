import React from 'react';
import { motion } from 'framer-motion';
import ThreeChart from '../components/ThreeChart';

const EmployerDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h2 className="text-3xl font-bold text-white mb-2">Employer Dashboard</h2>
          <p className="text-slate-400">Manage your job postings and applicants</p>
        </div>
        <button className="bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-0.5">
          + Post New Job
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-cyan-400 mb-4">Your Posted Jobs & Applicants</h3>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col"
          >
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pb-4 border-b border-slate-700/50 mb-4">
              <div>
                <h4 className="text-lg font-bold text-white">Senior React Developer</h4>
                <p className="text-slate-400 text-sm mt-1">Remote • $120k - $150k • Posted 2 days ago</p>
                <div className="flex gap-2 mt-3">
                  <span className="text-xs bg-slate-800 text-cyan-400 px-3 py-1 rounded-full border border-cyan-500/30">Active</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">Edit</button>
              </div>
            </div>

            {/* Applicants List (ATS feature) */}
            <div className="space-y-4">
              <h5 className="font-semibold text-slate-300">Applicants (2)</h5>
              
              <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <div>
                  <p className="text-sm font-bold text-white">Alice Johnson</p>
                  <a href="#" className="text-xs text-cyan-400 hover:underline">View Resume (PDF)</a>
                </div>
                <div className="flex items-center gap-2">
                  <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded px-2 py-1 focus:outline-none focus:border-cyan-500">
                    <option value="Pending">Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Interviewing" selected>Interviewing</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-between items-center bg-slate-800/50 p-3 rounded-xl border border-slate-700">
                <div>
                  <p className="text-sm font-bold text-white">Bob Smith</p>
                  <a href="#" className="text-xs text-cyan-400 hover:underline">View Resume (PDF)</a>
                </div>
                <div className="flex items-center gap-2">
                  <select className="bg-slate-900 border border-slate-700 text-slate-300 text-sm rounded px-2 py-1 focus:outline-none focus:border-cyan-500">
                    <option value="Pending" selected>Pending</option>
                    <option value="Reviewed">Reviewed</option>
                    <option value="Interviewing">Interviewing</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass p-6 rounded-2xl border border-slate-700/50"
          >
            <div className="text-center py-8">
              <p className="text-slate-500 mb-4">You have no other active job postings.</p>
              <button className="text-cyan-400 hover:text-cyan-300 font-medium">Create your first job post →</button>
            </div>
          </motion.div>
        </div>

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-purple-400 mb-4">Overview</h3>
          <div className="glass p-6 rounded-2xl border border-slate-700/50 mb-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <span className="text-slate-400">Total Active Jobs</span>
                <span className="text-2xl font-bold text-white">1</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <span className="text-slate-400">Total Applicants</span>
                <span className="text-2xl font-bold text-cyan-400">12</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b border-slate-800">
                <span className="text-slate-400">Profile Views</span>
                <span className="text-2xl font-bold text-purple-400">156</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-400">Subscription</span>
                <span className="text-sm font-bold bg-gradient-to-r from-amber-200 to-yellow-500 text-slate-900 px-3 py-1 rounded-full">Pro Plan</span>
              </div>
            </div>
          </div>
          
          <h3 className="text-xl font-bold text-purple-400 mb-4">Application Volume (Weekly)</h3>
          <ThreeChart />
        </div>
      </div>
    </div>
  );
};

export default EmployerDashboard;
