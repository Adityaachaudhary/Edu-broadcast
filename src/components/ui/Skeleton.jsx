import { useTheme } from '../../context/ThemeContext';

export function CardSkeleton() {
  const { dark } = useTheme();
  const cls = dark ? 'skeleton' : 'skeleton-light';
  return (
    <div className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/5 bg-white/[0.02]' : 'border-slate-200 bg-white'}`}>
      <div className={`h-36 ${cls}`} />
      <div className="p-4 space-y-2">
        <div className={`h-4 w-3/4 rounded ${cls}`} />
        <div className={`h-3 w-1/2 rounded ${cls}`} />
        <div className={`h-3 w-full rounded ${cls}`} />
        <div className={`h-3 w-2/3 rounded ${cls}`} />
      </div>
    </div>
  );
}

export function RowSkeleton() {
  const { dark } = useTheme();
  const cls = dark ? 'skeleton' : 'skeleton-light';
  return (
    <div className={`flex items-center gap-4 p-4 rounded-xl border ${dark ? 'border-white/5' : 'border-slate-200'}`}>
      <div className={`w-12 h-12 rounded-xl shrink-0 ${cls}`} />
      <div className="flex-1 space-y-2">
        <div className={`h-3.5 w-1/3 rounded ${cls}`} />
        <div className={`h-2.5 w-1/2 rounded ${cls}`} />
      </div>
      <div className={`h-6 w-16 rounded-full ${cls}`} />
    </div>
  );
}
