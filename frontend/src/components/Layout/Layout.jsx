import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';
import { Toaster } from '../ui/toaster';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <Footer />
      <Toaster />
    </div>
  );
};

export default Layout;