import { useQuery } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import { FileText, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService } from '../../services/content.service';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import ContentCard from '../../components/ui/ContentCard';
import EmptyState from '../../components/ui/EmptyState';
import { CardSkeleton } from '../../components/ui/Skeleton';
import Pagination from '../../components/ui/Pagination';

const PAGE_SIZE = 8;
const STATUSES = ['all', 'pending', 'approved', 'rejected'];

export default function MyContent() {
  const { dark } = useTheme();
  const [statusFilter, setStatusFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data: content = [], isLoading, isError } = useQuery({
    queryKey: ['teacher-content'],
    queryFn: contentService.getMyContent,
    refetchInterval: 30000,
  });

  const filtered = useMemo(() => {
    let res = content;
    if (statusFilter !== 'all') res = res.filter(c => c.status === statusFilter);
    if (search.trim()) {
      const q = search.toLowerCase();
      res = res.filter(c => c.title.toLowerCase().includes(q) || c.subject.toLowerCase().includes(q));
    }
    return res;
  }, [content, statusFilter, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex items-start justify-between">
          <div>
            <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
              My Content
            </h1>
            <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{content.length} total uploads</p>
          </div>
          <Link
            to="/teacher/upload"
            className="px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20"
          >
            + Upload
          </Link>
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
              placeholder="Search by title or subject..."
              className={`flex-1 py-2.5 text-sm bg-transparent outline-none ${dark ? 'text-white placeholder-slate-600' : 'text-slate-900 placeholder-slate-400'}`}
            />
          </div>
        </div>

        {/* Content grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {Array.from({ length: 8 }).map((_, i) => <CardSkeleton key={i} />)}
          </div>
        ) : isError ? (
          <EmptyState icon={FileText} title="Failed to load content" subtitle="Please try refreshing the page" />
        ) : paginated.length === 0 ? (
          <EmptyState
            icon={FileText}
            title={search || statusFilter !== 'all' ? 'No results found' : 'No content yet'}
            subtitle={search || statusFilter !== 'all' ? 'Try adjusting your filters' : 'Upload your first piece of content'}
          />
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
