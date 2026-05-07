import { useQuery } from '@tanstack/react-query';
import { LayoutDashboard, Upload, FileText, Clock, CheckCircle2, XCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService } from '../../services/content.service';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import StatCard from '../../components/ui/StatCard';
import ContentCard from '../../components/ui/ContentCard';
import EmptyState from '../../components/ui/EmptyState';
import { CardSkeleton } from '../../components/ui/Skeleton';
import { getScheduleStatus } from '../../utils/helpers';

export default function TeacherDashboard() {
  const { user } = useAuth();
  const { dark } = useTheme();

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['teacher-stats', user?.id],
    queryFn: () => contentService.getStats(user?.id),
  });

  const { data: content, isLoading: contentLoading } = useQuery({
    queryKey: ['teacher-content', user?.id],
    queryFn: contentService.getMyContent,
  });

  const recentContent = content?.slice(0, 4) || [];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div>
            <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
              Dashboard
            </h1>
            <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
              Welcome back, {user?.name}
            </p>
          </div>
          <Link
            to="/teacher/upload"
            className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20"
          >
            <Upload size={14} /> Upload Content
          </Link>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          <StatCard label="Total Uploaded" value={stats?.total} icon={FileText} color="indigo" loading={statsLoading} />
          <StatCard label="Pending" value={stats?.pending} icon={Clock} color="amber" loading={statsLoading} />
          <StatCard label="Approved" value={stats?.approved} icon={CheckCircle2} color="emerald" loading={statsLoading} />
          <StatCard label="Rejected" value={stats?.rejected} icon={XCircle} color="rose" loading={statsLoading} />
        </div>

        {/* Recent content */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className={`text-sm font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'}`}>Recent Uploads</h2>
            <Link to="/teacher/content" className="text-xs text-indigo-400 hover:text-indigo-300">View all →</Link>
          </div>

          {contentLoading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {Array.from({ length: 4 }).map((_, i) => <CardSkeleton key={i} />)}
            </div>
          ) : recentContent.length === 0 ? (
            <EmptyState
              icon={FileText}
              title="No uploads yet"
              subtitle="Start by uploading your first content piece"
              action={
                <Link to="/teacher/upload" className="px-4 py-2 rounded-xl text-xs font-semibold bg-indigo-500 text-white hover:bg-indigo-600">
                  Upload Now
                </Link>
              }
            />
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {recentContent.map(item => (
                <ContentCard key={item.id} item={item} />
              ))}
            </div>
          )}
        </div>
      </div>
    </AppLayout>
  );
}
