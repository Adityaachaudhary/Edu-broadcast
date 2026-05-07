import { useTheme } from '../../context/ThemeContext';

export default function EmptyState({ icon: Icon, title, subtitle, action }) {
  const { dark } = useTheme();
  return (
    <div className="flex flex-col items-center justify-center py-16 text-center">
      {Icon && (
        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
          <Icon size={24} className={dark ? 'text-slate-500' : 'text-slate-400'} />
        </div>
      )}
      <h3 className={`font-semibold text-sm mb-1 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{title}</h3>
      {subtitle && <p className={`text-xs max-w-xs ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{subtitle}</p>}
      {action && <div className="mt-4">{action}</div>}
    </div>
  );
}
