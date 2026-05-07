import { useQuery } from '@tanstack/react-query';
import { useParams } from 'react-router-dom';
import { Radio, Tv, BookOpen, Clock, RefreshCw } from 'lucide-react';
import { contentService } from '../../services/content.service';
import { useTheme } from '../../context/ThemeContext';
import { formatDate } from '../../utils/helpers';
import { Sun, Moon } from 'lucide-react';

export default function LivePage() {
  const { teacherId } = useParams();
  const { dark, toggle } = useTheme();

  const { data: live = [], isLoading, dataUpdatedAt, refetch } = useQuery({
    queryKey: ['live-content', teacherId],
    queryFn: () => contentService.getLiveContent(teacherId),
    refetchInterval: 30000, // auto-poll every 30s
  });

  const { data: teachers = [] } = useQuery({
    queryKey: ['teachers'],
    queryFn: contentService.getTeachers,
  });

  const teacher = teachers.find(t => t.id === teacherId);
  const lastUpdated = dataUpdatedAt ? new Date(dataUpdatedAt).toLocaleTimeString() : '';

  return (
    <div className={`min-h-screen ${dark ? 'bg-[#07070f] text-white' : 'bg-[#f5f5ff] text-slate-900'}`}>
      {/* Navbar */}
      <nav className={`sticky top-0 z-50 border-b h-14 flex items-center justify-between px-6 ${
        dark ? 'border-white/5 bg-[#07070f]/90 backdrop-blur-xl' : 'border-slate-200 bg-white/90 backdrop-blur-xl'
      }`}>
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Radio size={14} className="text-white" />
          </div>
          <span className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>EduCast</span>
          <span className={`hidden sm:block text-xs ${dark ? 'text-slate-500' : 'text-slate-400'}`}>/ Live</span>
        </div>

        <div className="flex items-center gap-3">
          {live.length > 0 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-500/25">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
              <span className="text-[11px] font-semibold text-rose-400">LIVE</span>
            </div>
          )}
          <button
            onClick={toggle}
            className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:bg-slate-100'}`}
          >
            {dark ? <Sun size={15} /> : <Moon size={15} />}
          </button>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="flex items-start justify-between mb-8">
          <div>
            <h1 className={`text-2xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
              {teacher ? `${teacher.name}'s Broadcast` : 'Live Broadcast'}
            </h1>
            {teacher && (
              <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
                {teacher.subject} · Currently broadcasting {live.length} item{live.length !== 1 ? 's' : ''}
              </p>
            )}
          </div>
          <button
            onClick={() => refetch()}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
              dark ? 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5' : 'border-slate-200 text-slate-500 hover:bg-slate-100'
            }`}
          >
            <RefreshCw size={12} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>

        {/* Content */}
        {isLoading ? (
          <div className="space-y-6">
            {[...Array(2)].map((_, i) => (
              <div key={i} className={`rounded-3xl border overflow-hidden ${dark ? 'border-white/5' : 'border-slate-200'}`}>
                <div className={`h-72 ${dark ? 'skeleton' : 'skeleton-light'}`} />
                <div className="p-6 space-y-2">
                  <div className={`h-5 w-1/2 rounded-lg ${dark ? 'skeleton' : 'skeleton-light'}`} />
                  <div className={`h-3 w-1/3 rounded ${dark ? 'skeleton' : 'skeleton-light'}`} />
                </div>
              </div>
            ))}
          </div>
        ) : live.length === 0 ? (
          <div className={`rounded-3xl border py-24 text-center ${dark ? 'border-white/5 bg-white/[0.01]' : 'border-slate-200 bg-white'}`}>
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 ${dark ? 'bg-white/5' : 'bg-slate-100'}`}>
              <Tv size={28} className={dark ? 'text-slate-600' : 'text-slate-400'} />
            </div>
            <h2 className={`text-lg font-semibold mb-2 ${dark ? 'text-slate-300' : 'text-slate-700'}`} style={{ fontFamily: 'var(--font-display)' }}>
              No content available
            </h2>
            <p className={`text-sm ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
              No active broadcasts at this time. Check back soon.
            </p>
            {lastUpdated && (
              <p className={`text-xs mt-3 ${dark ? 'text-slate-700' : 'text-slate-400'}`}>
                Last checked: {lastUpdated}
              </p>
            )}
          </div>
        ) : (
          <div className="space-y-6">
            {live.map((item) => (
              <div
                key={item.id}
                className={`rounded-3xl border overflow-hidden ${dark ? 'border-white/5 bg-white/[0.02]' : 'border-slate-200 bg-white shadow-md'}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden h-72 sm:h-96 bg-black">
                  <img
                    src={item.fileUrl}
                    alt={item.title}
                    className="w-full h-full object-contain"
                  />
                  {/* Live badge overlay */}
                  <div className="absolute top-4 left-4 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-rose-500 text-white text-xs font-bold shadow-lg">
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    LIVE NOW
                  </div>
                </div>

                {/* Info */}
                <div className="p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className={`text-xl font-bold mb-1 ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
                        {item.title}
                      </h2>
                      <div className="flex items-center gap-2">
                        <BookOpen size={12} className={dark ? 'text-slate-500' : 'text-slate-400'} />
                        <span className={`text-sm ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{item.subject}</span>
                        <span className={dark ? 'text-slate-700' : 'text-slate-300'}>·</span>
                        <span className={`text-sm ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{item.teacherName}</span>
                      </div>
                    </div>
                    <div className={`px-3 py-1.5 rounded-xl text-xs font-medium border shrink-0 ${
                      dark ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-400' : 'bg-indigo-50 border-indigo-200 text-indigo-600'
                    }`}>
                      Rotates every {item.rotationDuration}s
                    </div>
                  </div>

                  {item.description && (
                    <p className={`mt-3 text-sm leading-relaxed ${dark ? 'text-slate-500' : 'text-slate-600'}`}>
                      {item.description}
                    </p>
                  )}

                  <div className={`flex items-center gap-1.5 mt-4 text-xs ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
                    <Clock size={11} />
                    <span>Broadcasting until {formatDate(item.endTime)}</span>
                  </div>
                </div>
              </div>
            ))}

            {/* Auto-refresh note */}
            <p className={`text-center text-xs ${dark ? 'text-slate-700' : 'text-slate-400'}`}>
              Auto-refreshes every 30 seconds · Last updated at {lastUpdated}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
