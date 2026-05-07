import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Upload, FileText, CheckSquare, Library, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

const teacherLinks = [
  { to: '/teacher', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/teacher/upload', label: 'Upload', icon: Upload },
  { to: '/teacher/content', label: 'My Content', icon: FileText },
];

const principalLinks = [
  { to: '/principal', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/principal/approvals', label: 'Approvals', icon: CheckSquare },
  { to: '/principal/content', label: 'All Content', icon: Library },
];

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth();
  const { dark } = useTheme();

  const links = user?.role === 'teacher' ? teacherLinks : principalLinks;

  return (
    <>
      {/* Overlay for mobile */}
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full z-50 w-56 flex flex-col transition-transform duration-300 ${
          open ? 'translate-x-0' : '-translate-x-full'
        } ${dark ? 'bg-[#0d0d1a] border-r border-white/5' : 'bg-white border-r border-slate-200'}`}
      >
        {/* Header */}
        <div className={`h-14 flex items-center justify-between px-4 border-b ${dark ? 'border-white/5' : 'border-slate-200'}`}>
          <span className={`text-xs font-semibold uppercase tracking-widest ${dark ? 'text-slate-500' : 'text-slate-400'}`}>
            Menu
          </span>
          <button
            onClick={onClose}
            className={`p-1.5 rounded-lg ${dark ? 'text-slate-500 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-slate-700 hover:bg-slate-100'}`}
          >
            <X size={15} />
          </button>
        </div>

        {/* Nav links */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {links.map(({ to, label, icon: Icon, end }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? dark
                      ? 'bg-indigo-500/15 text-indigo-400'
                      : 'bg-indigo-50 text-indigo-600'
                    : dark
                    ? 'text-slate-400 hover:text-white hover:bg-white/5'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                }`
              }
            >
              <Icon size={16} />
              {label}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
}
