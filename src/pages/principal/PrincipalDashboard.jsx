import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';
import { FileText, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { contentService } from '../../services/content.service';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/ui/StatCard';
import { StatusBadge, ScheduleBadge } from '../../components/ui/StatusBadge';
import { RowSkeleton } from '../../components/ui/Skeleton';
import EmptyState from '../../components/ui/EmptyState';
import Pagination from '../../components/ui/Pagination';
import { getScheduleStatus } from '../../utils/helpers';
import { useAuth } from '../../context/AuthContext';

const PAGE_SIZE = 8;

export default function PrincipalDashboard() {
  const { user } = useAuth();
  const { dark } = useTheme();
  const [page, setPage] = useState(1);

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['principal-stats'],
    queryFn: () => contentService.getStats(),
  });

  const { data: pending = [], isLoading: pendingLoading } = useQuery({
    queryKey: ['pending-content'],
    queryFn: contentService.getPendingContent,
  });

  const totalPages = Math.max(1, Math.ceil(pending.length / PAGE_SIZE));
  const paginated = pending.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <AppLayout>
      <div className="space-y-6">
        <div>
          <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
            Dashboard
          </h1>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
            Welcome back, {user?.name}
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total Content" value={stats?.total} icon={FileText} color="indigo" loading={statsLoading} />
          <StatCard label="Pending Review" value={stats?.pending} icon={Clock} color="amber" loading={statsLoading} />
          <StatCard label="Approved" value={stats?.approved} icon={CheckCircle2} color="emerald" loading={statsLoading} />
          <StatCard label="Rejected" value={stats?.rejected} icon={XCircle} color="rose" loading={statsLoading} />
        </div>

        {/* Pending section */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <h2 className={`text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'}`}>Pending Approvals</h2>
            {pending.length > 0 && (
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/15 text-amber-400 border border-amber-400/20">
                {pending.length}
              </span>
            )}
          </div>

          {pendingLoading ? (
            <div className="space-y-2">
              {Array.from({ length: PAGE_SIZE }).map((_, i) => <RowSkeleton key={i} />)}
            </div>
          ) : pending.length === 0 ? (
            <EmptyState icon={CheckCircle2} title="No pending approvals" subtitle="All content has been reviewed" />
          ) : (
            <div className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/5' : 'border-slate-200'}`}>
              {paginated.map((item, idx) => (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 px-4 py-3 transition-colors ${
                    idx > 0 ? (dark ? 'border-t border-white/5' : 'border-t border-slate-100') : ''
                  } ${dark ? 'hover:bg-white/[0.02]' : 'hover:bg-slate-50'}`}
                >
                  <div className="w-12 h-12 rounded-xl overflow-hidden shrink-0">
                    {item.fileUrl
                      ? <img src={item.fileUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
                      : <div className={`w-full h-full ${dark ? 'bg-white/5' : 'bg-slate-100'}`} />
                    }
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-medium truncate ${dark ? 'text-white' : 'text-slate-900'}`}>{item.title}</p>
                    <p className={`text-xs truncate ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
                      {item.subject} · {item.teacherName}
                    </p>
                  </div>

                  <div className="hidden sm:flex items-center gap-2 shrink-0">
                    <ScheduleBadge scheduleStatus={getScheduleStatus(item.startTime, item.endTime)} />
                    <StatusBadge status={item.status} />
                  </div>
                </div>
              ))}
            </div>
          )}

          <Pagination page={page} totalPages={totalPages} total={pending.length} onPageChange={setPage} />
        </div>
      </div>
    </AppLayout>
  );
}
