import { getStatusColor, getScheduleColor } from '../../utils/helpers';

export function StatusBadge({ status }) {
  const label = status ? status.charAt(0).toUpperCase() + status.slice(1) : '—';
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${getStatusColor(status)}`}>
      <span className="w-1 h-1 rounded-full bg-current opacity-80" />
      {label}
    </span>
  );
}

export function ScheduleBadge({ scheduleStatus }) {
  const labels = { active: 'Live Now', scheduled: 'Scheduled', expired: 'Expired', unknown: 'Unknown' };
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-semibold border ${getScheduleColor(scheduleStatus)}`}>
      {scheduleStatus === 'active' && <span className="w-1.5 h-1.5 rounded-full bg-current animate-pulse" />}
      {labels[scheduleStatus] || scheduleStatus}
    </span>
  );
}
