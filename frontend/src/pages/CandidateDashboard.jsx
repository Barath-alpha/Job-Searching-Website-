import React from 'react';
import { motion } from 'framer-motion';

const CandidateDashboard = () => {
  return (
    <div className="container mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Profile Sidebar */}
        <div className="w-full md:w-1/3 lg:w-1/4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass p-6 rounded-3xl border border-slate-700/50 sticky top-24 relative overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-full h-24 bg-gradient-to-r from-cyan-500/20 to-purple-600/20 pointer-events-none"></div>
            
            <div className="flex flex-col items-center mt-6">
              <div className="h-24 w-24 rounded-full bg-slate-800 border-4 border-slate-900 flex items-center justify-center text-4xl mb-4 relative z-10 group cursor-pointer hover:border-cyan-500 transition-colors">
                👨‍💻
                <div className="absolute inset-0 bg-black/50 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-sm font-bold text-white">Edit</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-white">John Doe</h3>
              <p className="text-slate-400 text-sm mb-6">Frontend Developer</p>
              
              <div className="w-full space-y-3">
                <div className="flex items-center text-sm text-slate-300 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <span className="mr-3 text-lg">📧</span> john.doe@example.com
                </div>
                <div className="flex items-center text-sm text-slate-300 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <span className="mr-3 text-lg">📍</span> New York, NY
                </div>
                
                {/* Resume section */}
                <div className="flex flex-col text-sm text-slate-300 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <div className="flex items-center justify-between mb-2">
                    <span className="flex items-center"><span className="mr-3 text-lg">📄</span> Resume</span>
                    <span className="text-emerald-400 text-xs font-bold">Uploaded</span>
                  </div>
                  <div className="flex gap-2 mt-1">
                    <button className="flex-1 bg-slate-700 hover:bg-slate-600 text-white text-xs py-1.5 rounded transition-colors">View PDF</button>
                    <button className="flex-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-400 border border-cyan-500/30 text-xs py-1.5 rounded transition-colors">Update</button>
                  </div>
                </div>

                {/* Skills Section */}
                <div className="text-sm text-slate-300 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-semibold text-white">Top Skills</span>
                    <button className="text-cyan-400 text-xs hover:underline">Edit</button>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <span className="bg-slate-700 px-2 py-0.5 rounded text-xs">React</span>
                    <span className="bg-slate-700 px-2 py-0.5 rounded text-xs">Three.js</span>
                    <span className="bg-slate-700 px-2 py-0.5 rounded text-xs">Tailwind</span>
                    <span className="bg-slate-700 px-2 py-0.5 rounded text-xs">Node.js</span>
                    <span className="text-slate-500 text-xs self-center ml-1">+2 more</span>
                  </div>
                </div>
              </div>

              <div className="w-full mt-6">
                 <div className="flex justify-between text-xs mb-1">
                   <span className="text-slate-400">Profile Completeness</span>
                   <span className="text-cyan-400 font-bold">85%</span>
                 </div>
                 <div className="w-full bg-slate-800 rounded-full h-1.5">
                   <div className="bg-gradient-to-r from-cyan-500 to-purple-500 h-1.5 rounded-full" style={{ width: '85%' }}></div>
                 </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Applied Jobs Form */}
        <div className="w-full md:w-2/3 lg:w-3/4 space-y-8">
          <div>
            <h2 className="text-3xl font-bold text-white mb-6">Your Applications</h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center mb-4"
            >
              <div>
                <h4 className="text-lg font-bold text-white">UI/UX Designer</h4>
                <p className="text-slate-400 text-sm mt-1">CreativeSpace • London, UK</p>
                <div className="flex gap-2 mt-3 text-sm">
                  <span className="text-slate-400">Applied: Oct 12, 2023</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex flex-col items-end gap-2 w-full sm:w-auto">
                <span className="bg-purple-500/20 border border-purple-500/50 text-purple-400 px-4 py-1 rounded-full text-sm font-medium self-start sm:self-auto flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-purple-500"></span> Interviewing
                </span>
                <button className="text-cyan-400 text-sm hover:underline mt-1">View Details</button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center"
            >
              <div>
                <h4 className="text-lg font-bold text-white">Frontend Intern</h4>
                <p className="text-slate-400 text-sm mt-1">TechStart • Remote</p>
                <div className="flex gap-2 mt-3 text-sm">
                  <span className="text-slate-400">Applied: Sep 28, 2023</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex flex-col items-end gap-2 w-full sm:w-auto">
                <span className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-1 rounded-full text-sm font-medium self-start sm:self-auto flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-red-500"></span> Rejected
                </span>
                <button className="text-cyan-400 text-sm hover:underline mt-1">View Details</button>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center"
            >
              <div>
                <h4 className="text-lg font-bold text-white">Senior Backend Engineer</h4>
                <p className="text-slate-400 text-sm mt-1">DataFlow • New York, NY</p>
                <div className="flex gap-2 mt-3 text-sm">
                  <span className="text-slate-400">Applied: Nov 2, 2023</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex flex-col items-end gap-2 w-full sm:w-auto">
                <span className="bg-amber-500/10 border border-amber-500/30 text-amber-400 px-4 py-1 rounded-full text-sm font-medium self-start sm:self-auto flex items-center gap-1">
                  <span className="h-2 w-2 rounded-full bg-amber-500"></span> Reviewed
                </span>
                <button className="text-cyan-400 text-sm hover:underline mt-1">View Details</button>
              </div>
            </motion.div>

          </div>

          <div>
            <h2 className="text-2xl font-bold text-white mb-6">Saved Jobs (Bookmarked)</h2>
            <div className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col sm:flex-row justify-between items-start sm:items-center">
              <div>
                <h4 className="text-lg font-bold text-white">Fullstack Developer</h4>
                <p className="text-slate-400 text-sm mt-1">InnovateInc • Remote</p>
                <div className="flex gap-2 mt-3 text-sm">
                  <span className="text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded">$140k - $180k</span>
                </div>
              </div>
              <div className="mt-4 sm:mt-0 flex gap-2 w-full sm:w-auto">
                 <button className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">Apply Now</button>
                 <button className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-3 py-2 rounded-lg text-sm transition-colors text-xl">🔖</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CandidateDashboard;
