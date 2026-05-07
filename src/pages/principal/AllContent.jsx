import { useQuery } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import { FileText, Search } from 'lucide-react';
import { contentService } from '../../services/content.service';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import ContentCard from '../../components/ui/ContentCard';
import EmptyState from '../../components/ui/EmptyState';
import { CardSkeleton } from '../../components/ui/Skeleton';
import Pagination from '../../components/ui/Pagination';

const PAGE_SIZE = 8;
const STATUSES = ['all', 'pending', 'approved', 'rejected'];

export default function AllContent() {
  const { dark } = useTheme();
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data: content = [], isLoading } = useQuery({
    queryKey: ['all-content'],
    queryFn: () => contentService.getAllContent(),
    refetchInterval: 30000,
  });

  const filtered = useMemo(() => {
    let res = content;
    if (statusFilter !== 'all') res = res.filter(c => c.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      res = res.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.teacherName?.toLowerCase().includes(q)
      );
    }
    return res;
  }, [content, statusFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppLayout>
      <div className="space-y-5">
        <div>
          <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
            All Content
          </h1>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{content.length} total items</p>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className={`flex items-center gap-1 p-1 rounded-xl ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
            {STATUSES.map(s => (
              <button
                key={s}
                onClick={() => { setStatusFilter(s); setPage(1); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium capitalize transition-all ${
                  statusFilter === s
                    ? 'bg-indigo-500 text-white shadow-md'
                    : dark ? 'text-slate-400 hover:text-white' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                {s}
              </button>
            ))}
          </div>

          <div className={`flex items-center gap-2 px-3.5 rounded-xl border flex-1 ${
            dark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
          }`}>
            <Search size={13} className={dark ? 'text-slate-500' : 'text-slate-400'} />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search title, subject, teacher..."
              className={`flex-1 py-2.5 text-sm bg-transparent outline-none ${dark ? 'text-white placeholder-slate-600' : 'text-slate-900 placeholder-slate-400'}`}
            />
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : paginated.length === 0 ? (
          <EmptyState icon={FileText} title="No results found" subtitle="Try adjusting your filters" />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {paginated.map(item => <ContentCard key={item.id} item={item} />)}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} total={filtered.length} onPageChange={setPage} />
      </div>
    </AppLayout>
  );
}
