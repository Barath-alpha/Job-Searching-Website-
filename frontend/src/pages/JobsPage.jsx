import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const mockJobs = [
  { id: 1, title: 'Senior Frontend Developer', company: 'TechNova', location: 'Remote', type: 'Full-time', salary: '$120k - $150k', postedAt: '2d ago' },
  { id: 2, title: 'Backend Engineer', company: 'DataFlow', location: 'New York, NY', type: 'Full-time', salary: '$130k - $160k', postedAt: '1d ago' },
  { id: 3, title: 'UI/UX Designer', company: 'CreativeSpace', location: 'London, UK', type: 'Contract', salary: '£70k - £90k', postedAt: '5h ago' },
  { id: 4, title: 'DevOps Engineer', company: 'CloudWorks', location: 'Austin, TX', type: 'Full-time', salary: '$140k - $170k', postedAt: '3d ago' },
  { id: 5, title: 'Product Manager', company: 'InnovateInc', location: 'Remote', type: 'Full-time', salary: '$110k - $140k', postedAt: '1w ago' },
  { id: 6, title: 'Data Scientist', company: 'AiLabs', location: 'San Francisco, CA', type: 'Part-time', salary: '$80k - $100k', postedAt: '2w ago' },
];

const JobsPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState('All');
  
  const filteredJobs = mockJobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesType = typeFilter === 'All' || job.type === typeFilter;
    return matchesSearch && matchesType;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* Sidebar Filters */}
        <div className="w-full md:w-1/4">
          <div className="glass p-6 rounded-2xl sticky top-24">
            <h3 className="text-xl font-bold text-white mb-6">Filters</h3>
            
            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">Search</label>
              <input 
                type="text" 
                placeholder="Job title or company..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors"
              />
            </div>

            <div className="mb-6">
              <label className="block text-slate-400 text-sm mb-2">Job Type</label>
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full bg-slate-800/50 border border-slate-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-cyan-500 transition-colors appearance-none"
              >
                <option value="All">All Types</option>
                <option value="Full-time">Full-time</option>
                <option value="Part-time">Part-time</option>
                <option value="Contract">Contract</option>
              </select>
            </div>

            <button className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 text-white font-semibold py-2 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
              Apply Filters
            </button>
          </div>
        </div>

        {/* Job Listings */}
        <div className="w-full md:w-3/4">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-glow">
              {filteredJobs.length} {filteredJobs.length === 1 ? 'Job' : 'Jobs'} Found
            </h2>
            <div className="text-slate-400 text-sm">
              Sort by: <span className="text-cyan-400 font-semibold cursor-pointer">Relevance</span>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            {filteredJobs.length > 0 ? (
              filteredJobs.map((job, index) => (
                <motion.div 
                  key={job.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1, duration: 0.4 }}
                  whileHover={{ scale: 1.01, x: 5 }}
                  className="glass p-6 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-all flex flex-col sm:flex-row justify-between items-start sm:items-center group"
                >
                  <div className="flex-grow mb-4 sm:mb-0">
                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">{job.title}</h3>
                    <p className="text-slate-400 text-sm mt-1">{job.company} • {job.location}</p>
                    <div className="flex items-center gap-3 mt-3 flex-wrap">
                      <span className="text-xs bg-slate-800 text-slate-300 px-3 py-1 rounded-full">{job.type}</span>
                      <span className="text-xs border border-slate-700 text-slate-400 px-3 py-1 rounded-full">{job.salary}</span>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-3 min-w-[120px]">
                    <span className="text-xs text-slate-500">{job.postedAt}</span>
                    <Link to={`/jobs/${job.id}`} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-5 py-2 rounded-lg font-medium transition-colors text-sm w-full text-center">
                      View Details
                    </Link>
                  </div>
                </motion.div>
              ))
            ) : (
              <div className="glass p-12 rounded-2xl text-center">
                <p className="text-slate-400 text-lg">No jobs found matching your criteria.</p>
                <button 
                  onClick={() => { setSearchTerm(''); setTypeFilter('All'); }}
                  className="mt-4 text-cyan-400 hover:underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
          
          {/* Pagination */}
          {filteredJobs.length > 0 && (
            <div className="flex justify-center mt-10 gap-2">
              <button className="glass px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-colors border-slate-700/50">Prev</button>
              <button className="glass px-4 py-2 rounded-lg bg-cyan-500 text-white font-bold border-cyan-500/50">1</button>
              <button className="glass px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-colors border-slate-700/50">2</button>
              <button className="glass px-4 py-2 rounded-lg text-slate-400 hover:text-white transition-colors border-slate-700/50">Next</button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default JobsPage;
