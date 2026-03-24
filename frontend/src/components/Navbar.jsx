import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="glass sticky top-0 z-50 p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
          Job3D
        </Link>
        <div className="space-x-4">
          <Link to="/jobs" className="hover:text-cyan-400 transition-colors">Jobs</Link>
          <Link to="/login" className="hover:text-cyan-400 transition-colors">Login</Link>
          <Link to="/register" className="bg-cyan-500 hover:bg-cyan-600 text-white px-4 py-2 rounded-full transition-colors">
            Post a Job
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
