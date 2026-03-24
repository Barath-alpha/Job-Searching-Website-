import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const JobDetailsPage = () => {
  const { id } = useParams();
  
  const [showModal, setShowModal] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [hasApplied, setHasApplied] = useState(false);

  // Mock data for demonstration
  const job = {
    id,
    title: 'Senior Frontend Developer',
    company: 'TechNova',
    location: 'Remote',
    type: 'Full-time',
    salary: '$120k - $150k',
    postedAt: '2 days ago',
    description: 'We are looking for an experienced Frontend Developer to join our team. You will be responsible for building modern, interactive web applications using React and Three.js.',
    requirements: [
      '5+ years of experience with React',
      'Strong proficiency in JavaScript/TypeScript',
      'Experience with Three.js or WebGL is a huge plus',
      'Ability to create responsive and accessible UI components',
    ],
    benefits: ['Competitive salary', 'Health insurance', 'Flexible working hours', 'Remote work options']
  };

  const handleApply = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setIsSubmitting(false);
      setHasApplied(true);
    }, 1500);
  };

  return (
    <div className="container mx-auto px-4 py-12 max-w-5xl relative">
      
      {/* Application Modal */}
      <AnimatePresence>
        {showModal && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/80 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-slate-800 border border-slate-700/50 rounded-2xl w-full max-w-lg p-6 shadow-2xl relative"
            >
              <button 
                onClick={() => !isSubmitting && setShowModal(false)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white"
              >
                ✕
              </button>
              
              {!hasApplied ? (
                <>
                  <h3 className="text-2xl font-bold text-white mb-2">Apply for {job.title}</h3>
                  <p className="text-slate-400 text-sm mb-6">at {job.company}</p>
                  
                  <form onSubmit={handleApply} className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Resume</label>
                      <div className="flex items-center gap-3 p-3 bg-slate-900 border border-slate-700 rounded-xl">
                        <span className="text-2xl">📄</span>
                        <div className="text-sm">
                          <p className="text-white">John_Doe_Resume.pdf</p>
                          <p className="text-slate-500 text-xs">Using profile resume</p>
                        </div>
                      </div>
                    </div>
                    
                    <div>
                      <label className="block text-sm font-medium text-slate-300 mb-1">Cover Letter (Optional)</label>
                      <textarea 
                        className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 min-h-[120px]"
                        placeholder="Why are you a great fit?"
                      ></textarea>
                    </div>

                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-lg flex justify-center items-center"
                    >
                      {isSubmitting ? (
                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                      ) : (
                        "Submit Application"
                      )}
                    </button>
                  </form>
                </>
              ) : (
                <div className="text-center py-8">
                  <div className="h-20 w-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center text-4xl mx-auto mb-6">
                    ✓
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Application Sent Successfully!</h3>
                  <p className="text-slate-400 mb-8">The employer will review your profile shortly.</p>
                  <button 
                    onClick={() => setShowModal(false)}
                    className="w-full bg-slate-700 hover:bg-slate-600 text-white font-bold py-3 px-6 rounded-xl transition-colors"
                  >
                    Close
                  </button>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <Link to="/jobs" className="text-cyan-400 hover:text-cyan-300 font-medium mb-6 inline-block transition-colors">
        ← Back to Jobs
      </Link>
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass rounded-3xl p-8 md:p-12 border border-slate-700/50 shadow-2xl relative overflow-hidden"
      >
        {/* Decorative background element */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl from-cyan-500/10 to-purple-600/10 rounded-bl-full pointer-events-none -mr-10 -mt-10 blur-3xl"></div>

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 relative z-10">
          <div>
            <div className="flex items-center gap-4 mb-4">
              <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center font-bold text-white text-3xl shadow-lg">
                {job.company[0]}
              </div>
              <div>
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-1">{job.title}</h1>
                <p className="text-lg text-cyan-400 font-medium">{job.company}</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-6">
              <span className="flex items-center gap-2 text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
                📍 {job.location}
              </span>
              <span className="flex items-center gap-2 text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
                💼 {job.type}
              </span>
              <span className="flex items-center gap-2 text-slate-300 bg-slate-800/50 px-4 py-2 rounded-full border border-slate-700">
                💰 {job.salary}
              </span>
              <span className="flex items-center gap-2 text-slate-400 px-4 py-2">
                🕒 Posted {job.postedAt}
              </span>
            </div>
          </div>

          <div className="mt-8 md:mt-0 md:ml-8 w-full md:w-auto">
            {!hasApplied ? (
              <button 
                onClick={() => setShowModal(true)}
                className="w-full md:w-48 bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-400 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-xl shadow-lg shadow-cyan-500/25 transition-all transform hover:-translate-y-1"
              >
                Apply Now
              </button>
            ) : (
              <button 
                disabled
                className="w-full md:w-48 bg-emerald-500/20 text-emerald-400 border border-emerald-500/50 font-bold py-4 px-8 rounded-xl flex items-center justify-center gap-2"
              >
                ✓ Applied
              </button>
            )}
            <p className="text-center text-slate-500 text-xs mt-3">Usually responds within a week</p>
          </div>
        </div>

        <hr className="border-slate-800 my-8" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Job Description</h2>
              <p className="text-slate-300 leading-relaxed">
                {job.description}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Requirements</h2>
              <ul className="list-disc leading-relaxed text-slate-300 ml-5 space-y-2 marker:text-cyan-500">
                {job.requirements.map((req, index) => (
                  <li key={index}>{req}</li>
                ))}
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-white mb-4">Benefits</h2>
              <ul className="list-disc leading-relaxed text-slate-300 ml-5 space-y-2 marker:text-purple-500">
                {job.benefits.map((benefit, index) => (
                  <li key={index}>{benefit}</li>
                ))}
              </ul>
            </section>
          </div>

          <div className="col-span-1 space-y-6">
            <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-4">About {job.company}</h3>
              <p className="text-slate-400 text-sm mb-4 leading-relaxed">
                We are a fast-growing tech company focused on building the tools of the future. Join us to make an impact.
              </p>
              <Link to="#" className="text-cyan-400 text-sm font-medium hover:text-cyan-300">
                View Company Profile →
              </Link>
            </div>
            
            <div className="bg-slate-900/50 rounded-2xl p-6 border border-slate-800">
              <h3 className="text-lg font-bold text-white mb-4">Share this job</h3>
              <div className="flex gap-4">
                <button className="h-10 w-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors text-white border border-slate-700">in</button>
                <button className="h-10 w-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors text-white border border-slate-700">𝕏</button>
                <button className="h-10 w-10 rounded-full bg-slate-800 hover:bg-slate-700 flex items-center justify-center transition-colors text-white border border-slate-700">🔗</button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default JobDetailsPage;
