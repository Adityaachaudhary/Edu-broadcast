import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export default function Pagination({ page, totalPages, total, onPageChange }) {
  const { dark } = useTheme();
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
    const pg = page <= 3 ? i + 1 : page - 2 + i;
    return pg >= 1 && pg <= totalPages ? pg : null;
  }).filter(Boolean);

  return (
    <div className="flex flex-col items-center gap-2 pt-4">
      <div className="flex items-center gap-1">
        <button
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          className={`p-2 rounded-lg disabled:opacity-30 transition-all ${dark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
        >
          <ChevronLeft size={15} />
        </button>

        {pages[0] > 1 && (
          <>
            <button onClick={() => onPageChange(1)} className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${dark ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-100'}`}>1</button>
            {pages[0] > 2 && <span className={`px-1 text-xs ${dark ? 'text-slate-600' : 'text-slate-400'}`}>…</span>}
          </>
        )}

        {pages.map(pg => (
          <button
            key={pg}
            onClick={() => onPageChange(pg)}
            className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
              pg === page
                ? 'bg-indigo-500 text-white shadow-md shadow-indigo-500/20'
                : dark ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-100'
            }`}
          >
            {pg}
          </button>
        ))}

        {pages[pages.length - 1] < totalPages && (
          <>
            {pages[pages.length - 1] < totalPages - 1 && <span className={`px-1 text-xs ${dark ? 'text-slate-600' : 'text-slate-400'}`}>…</span>}
            <button onClick={() => onPageChange(totalPages)} className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${dark ? 'text-slate-400 hover:bg-white/5' : 'text-slate-600 hover:bg-slate-100'}`}>{totalPages}</button>
          </>
        )}

        <button
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          className={`p-2 rounded-lg disabled:opacity-30 transition-all ${dark ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-slate-100 text-slate-600'}`}
        >
          <ChevronRight size={15} />
        </button>
      </div>
      <span className={`text-[11px] ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
        Page {page} of {totalPages}{total != null ? ` · ${total} items` : ''}
      </span>
    </div>
  );
}
