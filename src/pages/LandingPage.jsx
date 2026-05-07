import { Link } from 'react-router-dom';
import { Radio, BookOpen, Shield, Zap, ArrowRight, Upload, CheckCircle2, Tv, Moon, Sun } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const FEATURES = [
  {
    icon: Upload,
    color: 'indigo',
    tag: 'For Teachers',
    title: 'Upload & Schedule',
    desc: 'Upload images, set broadcast windows, and track approval status in real time.',
  },
  {
    icon: Shield,
    color: 'violet',
    tag: 'For Principals',
    title: 'Approve & Manage',
    desc: 'Review all submitted content, approve or reject with reasons, filter by status.',
  },
  {
    icon: Tv,
    color: 'emerald',
    tag: 'For Students',
    title: 'Live Broadcast',
    desc: 'Public live page shows active content — no login needed, always up to date.',
  },
];

const STATS = [
  { value: '8+', label: 'Teachers' },
  { value: '80+', label: 'Content Items' },
  { value: '30s', label: 'Auto Refresh' },
  { value: '100%', label: 'Real-time' },
];

const TECH_BADGES = [
  'React Query', 'Dark Mode', 'Drag & Drop', 'Pagination',
  'Auto Polling', 'Skeleton Loaders', 'Protected Routes', 'Reusable Components',
];

export default function LandingPage() {
  const { dark, toggle } = useTheme();

  return (
    <div className={`min-h-screen relative overflow-x-hidden ${dark ? 'bg-[#050510] text-white' : 'bg-white text-slate-900'}`}>

      {/* Grid background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(${dark ? '#fff' : '#000'} 1px, transparent 1px), linear-gradient(90deg, ${dark ? '#fff' : '#000'} 1px, transparent 1px)`,
            backgroundSize: '60px 60px',
          }}
        />
        <div className={`absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[600px] rounded-full blur-[140px] opacity-20 ${dark ? 'bg-indigo-600' : 'bg-indigo-400'}`} />
        <div className={`absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full blur-[120px] opacity-10 ${dark ? 'bg-violet-600' : 'bg-violet-400'}`} />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 border-b ${dark ? 'border-white/5 bg-[#050510]/80 backdrop-blur-xl' : 'border-slate-100 bg-white/80 backdrop-blur-xl'}`}>
        <div className="max-w-6xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center shadow-lg shadow-indigo-500/40">
              <Radio size={14} className="text-white" />
            </div>
            <span className={`font-black text-sm tracking-tight ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}>
              EduCast
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className={`p-2 rounded-lg transition-all ${dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'}`}
            >
              {dark ? <Sun size={15} /> : <Moon size={15} />}
            </button>
            <Link
              to="/login"
              className="text-xs px-4 py-2 rounded-lg font-semibold bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/25"
            >
              Sign In
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative pt-40 pb-24 px-6 text-center">
        <div className="max-w-4xl mx-auto">

          {/* Pill badge */}
          <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold mb-10 border fade-in-up ${
            dark ? 'bg-indigo-500/10 border-indigo-500/20 text-indigo-300' : 'bg-indigo-50 border-indigo-200 text-indigo-600'
          }`}>
            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
            Content Broadcasting System for Schools
          </div>

          {/* Headline */}
          <h1
            className="text-6xl sm:text-8xl font-black leading-[0.9] mb-8 fade-in-up stagger-1"
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.04em' }}
          >
            <span className={dark ? 'text-white' : 'text-slate-900'}>Broadcast</span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-purple-400">
              Knowledge.
            </span>
          </h1>

          <p className={`text-base sm:text-lg max-w-lg mx-auto mb-12 leading-relaxed fade-in-up stagger-2 ${dark ? 'text-slate-400' : 'text-slate-500'}`}>
            A modern platform where teachers upload, principals approve, and students learn — all in real time.
          </p>

          {/* CTA buttons */}
          <div className="flex items-center justify-center gap-3 fade-in-up stagger-3">
            <Link
              to="/login"
              className="flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-2xl shadow-indigo-500/30 hover:-translate-y-0.5"
            >
              Get Started <ArrowRight size={15} />
            </Link>
            <Link
              to="/live/t1"
              className={`flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold text-sm border transition-all hover:-translate-y-0.5 ${
                dark ? 'border-white/10 text-slate-300 hover:bg-white/5' : 'border-slate-200 text-slate-700 hover:bg-slate-50 hover:shadow-md'
              }`}
            >
              <Radio size={14} className="text-indigo-400" /> View Live
            </Link>
          </div>
        </div>
      </section>

      {/* Stats strip */}
      <section className={`relative border-y ${dark ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="max-w-4xl mx-auto px-6 py-8 grid grid-cols-2 sm:grid-cols-4 gap-6">
          {STATS.map(s => (
            <div key={s.label} className="text-center">
              <div
                className="text-3xl font-black mb-1 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-violet-400"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {s.value}
              </div>
              <div className={`text-xs font-medium ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Feature cards */}
      <section className="relative max-w-5xl mx-auto px-6 py-24">
        <div className="text-center mb-14">
          <h2
            className={`text-3xl sm:text-4xl font-black mb-3 ${dark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}
          >
            Built for every role
          </h2>
          <p className={`text-sm ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
            One platform, three experiences — each tailored to how you work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FEATURES.map((f, i) => (
            <div
              key={f.tag}
              className={`relative rounded-2xl p-7 border fade-in-up stagger-${i + 2} overflow-hidden group transition-all hover:-translate-y-1 ${
                dark ? 'border-white/5 bg-white/[0.02] hover:bg-white/[0.04]' : 'border-slate-200 bg-white hover:shadow-xl hover:shadow-slate-200/60'
              }`}
            >
              {/* Glow on hover */}
              <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity rounded-2xl ${
                f.color === 'indigo' ? 'bg-indigo-500/5' : f.color === 'violet' ? 'bg-violet-500/5' : 'bg-emerald-500/5'
              }`} />

              <div className={`relative w-11 h-11 rounded-2xl flex items-center justify-center mb-5 ${
                f.color === 'indigo' ? 'bg-indigo-500/15 text-indigo-400'
                : f.color === 'violet' ? 'bg-violet-500/15 text-violet-400'
                : 'bg-emerald-500/15 text-emerald-400'
              }`}>
                <f.icon size={20} />
              </div>

              <span className={`relative text-[10px] font-black uppercase tracking-[0.12em] ${
                f.color === 'indigo' ? 'text-indigo-400' : f.color === 'violet' ? 'text-violet-400' : 'text-emerald-400'
              }`}>{f.tag}</span>

              <h3
                className={`relative text-lg font-black mt-1.5 mb-2.5 ${dark ? 'text-white' : 'text-slate-900'}`}
                style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.02em' }}
              >
                {f.title}
              </h3>
              <p className={`relative text-sm leading-relaxed ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech features strip */}
      <section className={`border-t ${dark ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="max-w-5xl mx-auto px-6 py-16 text-center">
          <p className={`text-xs font-bold uppercase tracking-[0.15em] mb-8 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
            Built with modern features
          </p>
          <div className="flex flex-wrap justify-center gap-2.5">
            {TECH_BADGES.map(b => (
              <span
                key={b}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold border ${
                  dark ? 'border-white/8 bg-white/[0.03] text-slate-400' : 'border-slate-200 bg-slate-50 text-slate-600'
                }`}
              >
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className={`border-t ${dark ? 'border-white/5' : 'border-slate-100'}`}>
        <div className="max-w-2xl mx-auto px-6 py-20 text-center">
          <h2
            className={`text-4xl sm:text-5xl font-black mb-4 ${dark ? 'text-white' : 'text-slate-900'}`}
            style={{ fontFamily: 'var(--font-display)', letterSpacing: '-0.03em' }}
          >
            Ready to broadcast?
          </h2>
          <p className={`text-sm mb-8 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
            Sign in with demo credentials and explore the full platform.
          </p>
          <Link
            to="/login"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-xl font-bold text-sm bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-2xl shadow-indigo-500/30 hover:-translate-y-0.5"
          >
            Sign In Now <ArrowRight size={15} />
          </Link>
        </div>
      </section>

    </div>
  );
}
