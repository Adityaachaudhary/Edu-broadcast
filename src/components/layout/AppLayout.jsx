import { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useSidebar } from '../../context/SidebarContext';

export default function AppLayout({ children }) {
  const { user } = useAuth();
  const { dark } = useTheme();
  const { sidebarOpen, setSidebarOpen } = useSidebar();

  return (
    <div className={`min-h-screen ${dark ? 'bg-[#0a0a15] text-white' : 'bg-slate-50 text-slate-900'}`}>
      {user && (
        <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      )}
      <Navbar
        sidebarOpen={sidebarOpen}
        onSidebarToggle={() => setSidebarOpen(o => !o)}
      />
      <main
        className={`pt-14 transition-all duration-300 ${sidebarOpen ? 'ml-56' : 'ml-0'}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          {children}
        </div>
      </main>
    </div>
  );
}
