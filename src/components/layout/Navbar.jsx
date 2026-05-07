import { Link, useNavigate } from 'react-router-dom';
import { Moon, Sun, LogOut, Radio, Menu } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar({ sidebarOpen, onSidebarToggle }) {
  const { user, logout } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login', { replace: true });
  };

  return (
    <nav
      className={`fixed top-0 right-0 z-40 h-14 flex items-center justify-between px-4 border-b transition-all duration-300 ${
        sidebarOpen ? 'left-56' : 'left-0'
      } ${dark ? 'bg-[#0d0d1a]/95 border-white/5 backdrop-blur-xl' : 'bg-white/95 border-slate-200 backdrop-blur-xl'}`}
    >
      <div className="flex items-center gap-3">
        {/* Sidebar toggle — only when logged in */}
        {user && (
          <button
            onClick={onSidebarToggle}
            className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
            title="Toggle menu"
          >
            <Menu size={16} />
          </button>
        )}

        {/* Logo */}
        <Link to={user ? (user.role === 'teacher' ? '/teacher' : '/principal') : '/'} className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Radio size={14} className="text-white" />
          </div>
          <span className={`font-bold text-sm tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
            EduCast
          </span>
        </Link>
      </div>

      {/* Right side */}
      <div className="flex items-center gap-2">
        <button
          onClick={toggle}
          className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
          title="Toggle theme"
        >
          {dark ? <Sun size={16} /> : <Moon size={16} />}
        </button>

        {user && (
          <>
            <div className={`hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-lg ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
              <div className="w-5 h-5 rounded-full bg-indigo-500 flex items-center justify-center text-white text-[10px] font-bold">
                {user.name[0]}
              </div>
              <span className={`text-xs font-medium ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                {user.name.split(' ')[0]}
              </span>
              <span className={`text-[10px] px-1.5 py-0.5 rounded-md font-medium capitalize ${
                user.role === 'principal' ? 'bg-violet-500/20 text-violet-400' : 'bg-indigo-500/20 text-indigo-400'
              }`}>
                {user.role}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-400 hover:text-rose-400 hover:bg-rose-400/10' : 'text-slate-500 hover:text-rose-500 hover:bg-rose-50'}`}
              title="Logout"
            >
              <LogOut size={15} />
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
