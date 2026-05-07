import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useState, useMemo } from 'react';
import { CheckCircle2, XCircle, Eye, Clock, Search } from 'lucide-react';
import toast from 'react-hot-toast';
import { contentService } from '../../services/content.service';
import { approvalService } from '../../services/approval.service';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import Modal from '../../components/ui/Modal';
import EmptyState from '../../components/ui/EmptyState';
import { RowSkeleton } from '../../components/ui/Skeleton';
import { StatusBadge, ScheduleBadge } from '../../components/ui/StatusBadge';
import { formatDate, getScheduleStatus, formatFileSize } from '../../utils/helpers';
import Pagination from '../../components/ui/Pagination';

export default function Approvals() {
  const { dark } = useTheme();
  const qc = useQueryClient();
  const [previewItem, setPreviewItem] = useState(null);
  const [rejectItem, setRejectItem] = useState(null);
  const [rejectReason, setRejectReason] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const PAGE_SIZE = 8;

  const { data: allPending = [], isLoading } = useQuery({
    queryKey: ['pending-content'],
    queryFn: contentService.getPendingContent,
    refetchInterval: 15000,
  });

  const pending = useMemo(() => {
    if (!search.trim()) return allPending;
    const q = search.toLowerCase();
    return allPending.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.subject.toLowerCase().includes(q) ||
      c.teacherName.toLowerCase().includes(q)
    );
  }, [allPending, search]);

  const totalPages = Math.max(1, Math.ceil(pending.length / PAGE_SIZE));
  const paginated = pending.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const invalidate = () => {
    qc.invalidateQueries({ queryKey: ['pending-content'] });
    qc.invalidateQueries({ queryKey: ['principal-stats'] });
    qc.invalidateQueries({ queryKey: ['all-content'] });
  };

  const approveMutation = useMutation({
    mutationFn: approvalService.approveContent,
    onSuccess: () => { toast.success('Content approved!'); invalidate(); },
    onError: (e) => toast.error(e.message),
  });

  const rejectMutation = useMutation({
    mutationFn: ({ id, reason }) => approvalService.rejectContent(id, reason),
    onSuccess: () => {
      toast.success('Content rejected');
      setRejectItem(null);
      setRejectReason('');
      invalidate();
    },
    onError: (e) => toast.error(e.message),
  });

  const handleReject = () => {
    if (!rejectReason.trim() || rejectReason.trim().length < 5) {
      toast.error('Please provide a reason (min 5 chars)');
      return;
    }
    rejectMutation.mutate({ id: rejectItem.id, reason: rejectReason });
  };

  return (
    <AppLayout>
      <div className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
              Pending Approvals
            </h1>
            <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
              {allPending.length} item{allPending.length !== 1 ? 's' : ''} awaiting review
            </p>
          </div>
          {allPending.length > 0 && (
            <span className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-400/10 text-amber-400 border border-amber-400/20">
              {allPending.length} pending
            </span>
          )}
        </div>

        {/* Search */}
        <div className={`flex items-center gap-2 px-3.5 rounded-xl border ${
          dark ? 'bg-white/5 border-white/10' : 'bg-white border-slate-200'
        }`}>
          <Search size={13} className={dark ? 'text-slate-500' : 'text-slate-400'} />
          <input
            value={search}
            onChange={e => { setSearch(e.target.value); setPage(1); }}
            placeholder="Search by title, subject or teacher..."
            className={`flex-1 py-2.5 text-sm bg-transparent outline-none ${dark ? 'text-white placeholder-slate-600' : 'text-slate-900 placeholder-slate-400'}`}
          />
        </div>

        {isLoading ? (
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, i) => <RowSkeleton key={i} />)}
          </div>
        ) : pending.length === 0 ? (
          <EmptyState icon={CheckCircle2} title="All caught up!" subtitle="No content pending approval right now" />
        ) : (
          <div className={`rounded-2xl border overflow-hidden ${dark ? 'border-white/5' : 'border-slate-200'}`}>
            {paginated.map((item, idx) => {
              const sched = getScheduleStatus(item.startTime, item.endTime);
              return (
                <div
                  key={item.id}
                  className={`flex items-center gap-4 px-4 py-3.5 transition-colors ${
                    idx > 0 ? (dark ? 'border-t border-white/5' : 'border-t border-slate-100') : ''
                  } ${dark ? 'hover:bg-white/[0.02]' : 'hover:bg-slate-50'}`}
                >
                  {/* Thumbnail */}
                  <div
                    className="w-14 h-14 rounded-xl overflow-hidden shrink-0 cursor-pointer group relative"
                    onClick={() => setPreviewItem(item)}
                  >
                    {item.fileUrl
                      ? <img src={item.fileUrl} alt="" className="w-full h-full object-cover group-hover:scale-105 transition-transform" loading="lazy" />
                      : <div className={`w-full h-full ${dark ? 'bg-white/5' : 'bg-slate-100'}`} />
                    }
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                      <Eye size={13} className="text-white" />
                    </div>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className={`text-sm font-semibold truncate ${dark ? 'text-white' : 'text-slate-900'}`}>{item.title}</p>
                    <p className={`text-xs truncate ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
                      {item.subject} · {item.teacherName}
                    </p>
                    <div className={`flex items-center gap-1 mt-0.5 text-[10px] ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
                      <Clock size={8} />
                      {formatDate(item.startTime)} → {formatDate(item.endTime)}
                    </div>
                  </div>

                  <div className="hidden md:flex items-center gap-2 shrink-0">
                    <ScheduleBadge scheduleStatus={sched} />
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      onClick={() => setPreviewItem(item)}
                      className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-500 hover:text-white hover:bg-white/5' : 'text-slate-400 hover:text-slate-900 hover:bg-slate-100'}`}
                      title="Preview"
                    >
                      <Eye size={15} />
                    </button>
                    <button
                      onClick={() => approveMutation.mutate(item.id)}
                      disabled={approveMutation.isPending}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all disabled:opacity-50 ${
                        dark ? 'bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25' : 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                      }`}
                    >
                      <CheckCircle2 size={13} /> Approve
                    </button>
                    <button
                      onClick={() => setRejectItem(item)}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                        dark ? 'bg-rose-500/15 text-rose-400 hover:bg-rose-500/25' : 'bg-rose-50 text-rose-600 hover:bg-rose-100'
                      }`}
                    >
                      <XCircle size={13} /> Reject
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        <Pagination page={page} totalPages={totalPages} total={pending.length} onPageChange={setPage} />
      </div>

      {/* Preview Modal */}
      <Modal open={!!previewItem} onClose={() => setPreviewItem(null)} title={previewItem?.title || ''} size="lg">
        {previewItem && (
          <div className="space-y-4">
            <div className="rounded-xl overflow-hidden">
              <img src={previewItem.fileUrl} alt={previewItem.title} className="w-full max-h-64 object-contain bg-black/10" />
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div><span className="text-slate-500">Subject</span><p className="font-medium mt-0.5">{previewItem.subject}</p></div>
              <div><span className="text-slate-500">Teacher</span><p className="font-medium mt-0.5">{previewItem.teacherName}</p></div>
              <div><span className="text-slate-500">Start</span><p className="font-medium mt-0.5">{formatDate(previewItem.startTime)}</p></div>
              <div><span className="text-slate-500">End</span><p className="font-medium mt-0.5">{formatDate(previewItem.endTime)}</p></div>
              <div><span className="text-slate-500">Rotation</span><p className="font-medium mt-0.5">{previewItem.rotationDuration}s</p></div>
              <div><span className="text-slate-500">File Size</span><p className="font-medium mt-0.5">{formatFileSize(previewItem.fileSize)}</p></div>
            </div>
            {previewItem.description && <p className="text-xs text-slate-500">{previewItem.description}</p>}
            <div className="flex gap-2 pt-2">
              <button
                onClick={() => { approveMutation.mutate(previewItem.id); setPreviewItem(null); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-emerald-500 text-white hover:bg-emerald-600 transition-all flex items-center justify-center gap-2"
              >
                <CheckCircle2 size={15} /> Approve
              </button>
              <button
                onClick={() => { setRejectItem(previewItem); setPreviewItem(null); }}
                className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-rose-500/20 text-rose-400 hover:bg-rose-500/30 transition-all flex items-center justify-center gap-2 border border-rose-500/20"
              >
                <XCircle size={15} /> Reject
              </button>
            </div>
          </div>
        )}
      </Modal>

      {/* Reject Modal */}
      <Modal open={!!rejectItem} onClose={() => { setRejectItem(null); setRejectReason(''); }} title="Reject Content">
        <div className="space-y-4">
          <p className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
            Rejecting: <span className="font-semibold">{rejectItem?.title}</span>
          </p>
          <div>
            <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
              Rejection Reason *
            </label>
            <textarea
              value={rejectReason}
              onChange={e => setRejectReason(e.target.value)}
              rows={4}
              placeholder="Please provide a clear reason for rejection..."
              className={`w-full px-3.5 py-2.5 rounded-xl text-sm border outline-none resize-none transition-all ${
                dark
                  ? 'bg-white/5 border-white/10 text-white placeholder-slate-600 focus:border-rose-500/50'
                  : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-rose-400'
              }`}
            />
            <p className={`text-[10px] mt-1 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
              Minimum 5 characters required
            </p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleReject}
              disabled={rejectMutation.isPending}
              className="flex-1 py-2.5 rounded-xl text-sm font-semibold bg-rose-500 text-white hover:bg-rose-600 transition-all disabled:opacity-50"
            >
              {rejectMutation.isPending ? 'Rejecting...' : 'Confirm Rejection'}
            </button>
            <button
              onClick={() => { setRejectItem(null); setRejectReason(''); }}
              className={`px-4 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                dark ? 'border-white/10 text-slate-400 hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Cancel
            </button>
          </div>
        </div>
      </Modal>
    </AppLayout>
  );
}
