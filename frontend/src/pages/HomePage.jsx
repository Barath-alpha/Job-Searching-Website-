import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const featuredJobs = [
  { id: 1, title: 'Senior Frontend Developer', company: 'TechCorp', location: 'Remote', salary: '$120k - $150k', tags: ['React', 'Three.js', 'Tailwind'] },
  { id: 2, title: 'Backend Engineer', company: 'DataSystems', location: 'New York, NY', salary: '$130k - $160k', tags: ['Node.js', 'MongoDB', 'Redis'] },
  { id: 3, title: 'UI/UX Designer', company: 'CreativeStudio', location: 'London, UK', salary: '£70k - £90k', tags: ['Figma', 'Prototyping', 'User Research'] },
];

const HomePage = () => {
  return (
    <div className="container mx-auto px-4 py-16 flex flex-col items-center">
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center">
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-7xl font-bold mb-6 text-glow"
        >
          Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">Dream Job</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-300 mb-10 max-w-2xl"
        >
          Explore the best opportunities with our modern 3D job board experience.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.4 }}
          className="flex space-x-4"
        >
          <Link to="/jobs" className="glass px-8 py-3 rounded-full text-lg font-semibold hover:bg-cyan-500 hover:text-white transition-colors duration-300 border-cyan-500/50">
            Find a Job
          </Link>
          <Link to="/register" className="glass px-8 py-3 rounded-full text-lg font-semibold hover:bg-purple-500 hover:text-white transition-colors duration-300 border-purple-500/50">
            Post a Job
          </Link>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-6xl mt-20"
      >
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-white mb-2">Featured Opportunities</h2>
            <p className="text-slate-400">Hand-picked jobs from top companies.</p>
          </div>
          <Link to="/jobs" className="text-cyan-400 hover:text-cyan-300 transition-colors flex items-center gap-1 group">
            View all jobs <span className="group-hover:translate-x-1 transition-transform">→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredJobs.map((job, index) => (
            <motion.div 
              key={job.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass p-6 rounded-2xl border border-slate-700/50 hover:border-cyan-500/50 transition-colors flex flex-col h-full group"
            >
              <div className="flex-grow">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white text-lg">
                    {job.company[0]}
                  </div>
                  <span className="text-xs font-semibold text-cyan-400 bg-cyan-400/10 px-2 py-1 rounded-full">New</span>
                </div>
                <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-400 transition-colors">{job.title}</h3>
                <p className="text-slate-400 text-sm mb-4">{job.company} • {job.location}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {job.tags.map(tag => (
                    <span key={tag} className="text-xs bg-slate-800/50 text-slate-300 px-2 py-1 rounded-md">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-800">
                <span className="font-semibold text-white">{job.salary}</span>
                <Link to={`/jobs/${job.id}`} className="text-sm font-medium text-cyan-400 hover:text-cyan-300">
                  Apply Now
                </Link>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default HomePage;
