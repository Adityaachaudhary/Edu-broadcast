import { formatDistanceToNow, format, isAfter, isBefore, parseISO } from 'date-fns';

export const formatDate = (dateStr) => {
  if (!dateStr) return '—';
  try {
    return format(parseISO(dateStr), 'MMM dd, yyyy HH:mm');
  } catch { return '—'; }
};

export const timeAgo = (dateStr) => {
  if (!dateStr) return '';
  try {
    return formatDistanceToNow(parseISO(dateStr), { addSuffix: true });
  } catch { return ''; }
};

export const getScheduleStatus = (startTime, endTime) => {
  const now = new Date();
  try {
    const start = parseISO(startTime);
    const end = parseISO(endTime);
    if (isAfter(now, start) && isBefore(now, end)) return 'active';
    if (isBefore(now, start)) return 'scheduled';
    return 'expired';
  } catch { return 'unknown'; }
};

export const formatFileSize = (bytes) => {
  if (!bytes) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
};

export const getStatusColor = (status) => {
  switch (status) {
    case 'approved': return 'text-emerald-400 bg-emerald-400/10 border-emerald-400/20';
    case 'pending': return 'text-amber-400 bg-amber-400/10 border-amber-400/20';
    case 'rejected': return 'text-rose-400 bg-rose-400/10 border-rose-400/20';
    default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  }
};

export const getScheduleColor = (scheduleStatus) => {
  switch (scheduleStatus) {
    case 'active': return 'text-indigo-400 bg-indigo-400/10 border-indigo-400/20';
    case 'scheduled': return 'text-sky-400 bg-sky-400/10 border-sky-400/20';
    case 'expired': return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
    default: return 'text-slate-400 bg-slate-400/10 border-slate-400/20';
  }
};

export const generateId = () => `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
