import React from 'react';

const Footer = () => {
  return (
    <footer className="glass mt-12 py-6">
      <div className="container mx-auto text-center text-slate-400">
        <p>&copy; {new Date().getFullYear()} Job3D. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
