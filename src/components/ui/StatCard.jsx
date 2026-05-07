import { useTheme } from '../../context/ThemeContext';

export default function StatCard({ label, value, icon: Icon, color = 'indigo', loading = false }) {
  const { dark } = useTheme();

  const colorMap = {
    indigo: 'text-indigo-400 bg-indigo-400/10',
    amber: 'text-amber-400 bg-amber-400/10',
    emerald: 'text-emerald-400 bg-emerald-400/10',
    rose: 'text-rose-400 bg-rose-400/10',
    violet: 'text-violet-400 bg-violet-400/10',
  };

  if (loading) {
    return (
      <div className={`rounded-2xl p-5 border ${dark ? 'border-white/5 bg-white/2' : 'border-slate-200 bg-white'}`}>
        <div className={`w-8 h-8 rounded-xl mb-3 ${dark ? 'skeleton' : 'skeleton-light'}`} />
        <div className={`h-7 w-16 rounded-lg mb-1 ${dark ? 'skeleton' : 'skeleton-light'}`} />
        <div className={`h-3 w-24 rounded ${dark ? 'skeleton' : 'skeleton-light'}`} />
      </div>
    );
  }

  return (
    <div className={`rounded-2xl p-5 border transition-all hover:scale-[1.02] ${
      dark ? 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]' : 'border-slate-200 bg-white hover:shadow-md'
    }`}>
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${colorMap[color] || colorMap.indigo}`}>
        {Icon && <Icon size={18} />}
      </div>
      <div className={`text-2xl font-bold mb-0.5 ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
        {value ?? '—'}
      </div>
      <div className={`text-xs font-medium ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{label}</div>
    </div>
  );
}
