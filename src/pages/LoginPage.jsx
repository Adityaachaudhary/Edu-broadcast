import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useNavigate, Link } from 'react-router-dom';
import { Eye, EyeOff, Radio, LogIn, ArrowLeft, CheckCircle } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import toast from 'react-hot-toast';

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export default function LoginPage() {
  const { login } = useAuth();
  const { dark, toggle } = useTheme();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  const { register, handleSubmit, setValue, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const user = await login(data.email, data.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'teacher' ? '/teacher' : '/principal');
    } catch (err) {
      toast.error(err.message || 'Login failed');
    }
  };

  const fillDemo = (role) => {
    const creds = role === 'principal'
      ? { email: 'principal@school.edu', password: 'password123' }
      : { email: 'teacher@school.edu', password: 'password123' };
    setValue('email', creds.email, { shouldValidate: true });
    setValue('password', creds.password, { shouldValidate: true });
  };

  return (
    <div className={`min-h-screen flex flex-col grain ${dark ? 'bg-[#07070f] text-white' : 'bg-[#f8f7ff] text-slate-900'}`}>
      {/* Thin navbar */}
      <nav className={`border-b h-14 flex items-center justify-between px-6 ${dark ? 'border-white/5' : 'border-slate-200'}`}>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className={`flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg transition-all ${
              dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
            }`}
          >
            <ArrowLeft size={14} /> Back
          </Link>
          <div className={`w-px h-4 ${dark ? 'bg-white/10' : 'bg-slate-200'}`} />
          <Link to="/" className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-indigo-500 flex items-center justify-center">
              <Radio size={14} className="text-white" />
            </div>
            <span className="font-bold text-sm" style={{ fontFamily: 'var(--font-display)' }}>EduCast</span>
          </Link>
        </div>
        <button
          onClick={toggle}
          className={`text-xs px-3 py-1.5 rounded-lg font-medium ${dark ? 'text-slate-400 hover:text-white hover:bg-white/5' : 'text-slate-500 hover:bg-slate-100'}`}
        >
          {dark ? '☀ Light' : '☾ Dark'}
        </button>
      </nav>

      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className={`absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] rounded-full blur-[100px] opacity-20 ${dark ? 'bg-indigo-600' : 'bg-indigo-300'}`} />
      </div>

      <div className="flex-1 flex items-center justify-center px-4 py-12 relative">
        <div className={`w-full max-w-sm rounded-2xl border p-8 shadow-2xl fade-in-up ${
          dark ? 'border-white/8 bg-white/[0.03]' : 'border-slate-200 bg-white'
        }`}>
          <div className="text-center mb-8">
            <div className="w-12 h-12 rounded-2xl bg-indigo-500 flex items-center justify-center mx-auto mb-4 shadow-xl shadow-indigo-500/30">
              <Radio size={22} className="text-white" />
            </div>
            <h1 className="text-xl font-bold mb-1" style={{ fontFamily: 'var(--font-display)' }}>Sign in</h1>
            <p className={`text-xs ${dark ? 'text-slate-500' : 'text-slate-500'}`}>Enter your credentials to continue</p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Email
              </label>
              <input
                id="email"
                type="email"
                autoComplete="email"
                {...register('email')}
                className={`w-full px-3.5 py-2.5 rounded-xl text-sm border outline-none transition-all ${
                  dark
                    ? 'bg-white/5 border-white/10 text-white placeholder-slate-600 focus:border-indigo-500/60 focus:bg-white/8'
                    : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400 focus:bg-white'
                } ${errors.email ? 'border-rose-500/60' : ''}`}
                placeholder="you@school.edu"
              />
              {errors.email && <p className="text-rose-400 text-[11px] mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className={`block text-xs font-medium mb-1.5 ${dark ? 'text-slate-300' : 'text-slate-700'}`}>
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPass ? 'text' : 'password'}
                  autoComplete="current-password"
                  {...register('password')}
                  className={`w-full px-3.5 py-2.5 pr-10 rounded-xl text-sm border outline-none transition-all ${
                    dark
                      ? 'bg-white/5 border-white/10 text-white placeholder-slate-600 focus:border-indigo-500/60 focus:bg-white/8'
                      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400 focus:bg-white'
                  } ${errors.password ? 'border-rose-500/60' : ''}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className={`absolute right-3 top-1/2 -translate-y-1/2 ${dark ? 'text-slate-500 hover:text-slate-300' : 'text-slate-400 hover:text-slate-600'}`}
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-rose-400 text-[11px] mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
            >
              {isSubmitting ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <><LogIn size={15} /> Sign in</>
              )}
            </button>
          </form>

          {/* Demo fill buttons */}
          <div className={`mt-6 pt-4 border-t ${dark ? 'border-white/5' : 'border-slate-100'}`}>
            <p className={`text-[10px] text-center mb-3 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>Quick demo fill</p>

            {/* Credential info */}
            <div className="space-y-2 mb-3">
              {[
                { role: 'Principal', email: 'principal@school.edu' },
                { role: 'Teacher',   email: 'teacher@school.edu' },
              ].map(c => (
                <div key={c.role} className={`flex items-start gap-2 p-2.5 rounded-xl text-xs ${dark ? 'bg-white/[0.03] border border-white/5' : 'bg-slate-50 border border-slate-100'}`}>
                  <CheckCircle size={12} className="text-emerald-400 mt-0.5 shrink-0" />
                  <div>
                    <span className={`font-semibold ${dark ? 'text-slate-300' : 'text-slate-700'}`}>{c.role}</span>
                    <span className={`block ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{c.email}</span>
                    <span className={`${dark ? 'text-slate-600' : 'text-slate-400'}`}>password123</span>
                  </div>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {['principal', 'teacher'].map(role => (
                <button
                  key={role}
                  type="button"
                  onClick={() => fillDemo(role)}
                  className={`py-2 rounded-lg text-xs font-medium transition-all capitalize ${
                    dark ? 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
