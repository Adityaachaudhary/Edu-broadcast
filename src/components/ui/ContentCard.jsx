import { useState } from 'react';
import { Image, Clock, BookOpen, AlertCircle, CheckCircle2, XCircle, Eye } from 'lucide-react';
import { StatusBadge, ScheduleBadge } from './StatusBadge';
import { formatDate, formatFileSize, getScheduleStatus } from '../../utils/helpers';
import { useTheme } from '../../context/ThemeContext';
import Modal from './Modal';

export default function ContentCard({ item, actions }) {
  const { dark } = useTheme();
  const [previewOpen, setPreviewOpen] = useState(false);
  const scheduleStatus = getScheduleStatus(item.startTime, item.endTime);

  return (
    <>
      <div className={`rounded-2xl border overflow-hidden transition-all hover:scale-[1.01] ${
        dark ? 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]' : 'border-slate-200 bg-white hover:shadow-md'
      }`}>
        {/* Thumbnail */}
        <div
          className="relative h-36 overflow-hidden cursor-pointer group"
          onClick={() => setPreviewOpen(true)}
        >
          {item.fileUrl ? (
            <img
              src={item.fileUrl}
              alt={item.title}
              className="w-full h-full object-cover transition-transform group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className={`w-full h-full flex items-center justify-center ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
              <Image size={32} className={dark ? 'text-slate-600' : 'text-slate-300'} />
            </div>
          )}
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
            <Eye size={20} className="text-white" />
          </div>
          <div className="absolute top-2 left-2">
            <ScheduleBadge scheduleStatus={scheduleStatus} />
          </div>
          <div className="absolute top-2 right-2">
            <StatusBadge status={item.status} />
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <div className="flex items-start gap-2 mb-2">
            <div className="flex-1 min-w-0">
              <h3 className={`font-semibold text-sm leading-tight line-clamp-1 ${dark ? 'text-white' : 'text-slate-900'}`}>
                {item.title}
              </h3>
              <div className="flex items-center gap-1 mt-1">
                <BookOpen size={10} className={dark ? 'text-slate-500' : 'text-slate-400'} />
                <span className={`text-[11px] ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{item.subject}</span>
              </div>
            </div>
          </div>

          {item.description && (
            <p className={`text-[11px] line-clamp-2 mb-3 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
              {item.description}
            </p>
          )}

          <div className={`flex items-center gap-1.5 text-[10px] mb-3 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
            <Clock size={9} />
            <span>{formatDate(item.startTime)}</span>
            <span>→</span>
            <span>{formatDate(item.endTime)}</span>
          </div>

          {item.status === 'rejected' && item.rejectionReason && (
            <div className={`flex gap-2 p-2.5 rounded-xl mb-3 text-[11px] ${dark ? 'bg-rose-500/10 border border-rose-500/20' : 'bg-rose-50 border border-rose-200'}`}>
              <AlertCircle size={12} className="text-rose-400 shrink-0 mt-0.5" />
              <span className={dark ? 'text-rose-300' : 'text-rose-600'}>{item.rejectionReason}</span>
            </div>
          )}

          {item.teacherName && (
            <div className={`text-[10px] mb-3 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
              By <span className={dark ? 'text-slate-400' : 'text-slate-600'}>{item.teacherName}</span>
            </div>
          )}

          {actions && <div className="flex gap-2">{actions}</div>}
        </div>
      </div>

      {/* Preview Modal */}
      <Modal open={previewOpen} onClose={() => setPreviewOpen(false)} title={item.title} size="xl">
        <div className="space-y-4">
          {item.fileUrl && (
            <div className="rounded-xl overflow-hidden bg-black/20">
              <img src={item.fileUrl} alt={item.title} className="w-full max-h-80 object-contain" />
            </div>
          )}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div>
              <span className="text-slate-500">Subject</span>
              <p className="font-medium mt-0.5">{item.subject}</p>
            </div>
            <div>
              <span className="text-slate-500">Status</span>
              <div className="mt-0.5"><StatusBadge status={item.status} /></div>
            </div>
            <div>
              <span className="text-slate-500">Start Time</span>
              <p className="font-medium mt-0.5">{formatDate(item.startTime)}</p>
            </div>
            <div>
              <span className="text-slate-500">End Time</span>
              <p className="font-medium mt-0.5">{formatDate(item.endTime)}</p>
            </div>
            <div>
              <span className="text-slate-500">Rotation</span>
              <p className="font-medium mt-0.5">{item.rotationDuration}s</p>
            </div>
            <div>
              <span className="text-slate-500">File Size</span>
              <p className="font-medium mt-0.5">{formatFileSize(item.fileSize)}</p>
            </div>
          </div>
          {item.description && (
            <div className="text-xs">
              <span className="text-slate-500">Description</span>
              <p className="mt-0.5">{item.description}</p>
            </div>
          )}
        </div>
      </Modal>
    </>
  );
}
