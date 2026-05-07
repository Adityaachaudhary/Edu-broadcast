import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState, useRef, useCallback } from 'react';
import { Upload, X, Image, CheckCircle2, AlertCircle } from 'lucide-react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { contentService } from '../../services/content.service';
import { useTheme } from '../../context/ThemeContext';
import AppLayout from '../../components/layout/AppLayout';
import { formatFileSize } from '../../utils/helpers';

const SUBJECTS = ['Mathematics', 'Science', 'Physics', 'Chemistry', 'Biology', 'History', 'Geography', 'English', 'Computer Science', 'Art'];

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  subject: z.string().min(1, 'Subject is required'),
  description: z.string().optional(),
  startTime: z.string().min(1, 'Start time is required'),
  endTime: z.string().min(1, 'End time is required'),
  rotationDuration: z.string().optional(),
}).refine(data => {
  if (data.startTime && data.endTime) {
    return new Date(data.endTime) > new Date(data.startTime);
  }
  return true;
}, { message: 'End time must be after start time', path: ['endTime'] });

export default function UploadContent() {
  const { dark } = useTheme();
  const navigate = useNavigate();
  const qc = useQueryClient();
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [fileError, setFileError] = useState('');
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  });

  const mutation = useMutation({
    mutationFn: contentService.uploadContent,
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['teacher-content'] });
      qc.invalidateQueries({ queryKey: ['teacher-stats'] });
      toast.success('Content uploaded successfully!');
      navigate('/teacher/content');
    },
    onError: (err) => toast.error(err.message),
  });

  const validateAndSetFile = (f) => {
    setFileError('');
    const allowed = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowed.includes(f.type)) {
      setFileError('Only JPG, PNG, GIF files allowed');
      return;
    }
    if (f.size > 10 * 1024 * 1024) {
      setFileError('File must be under 10MB');
      return;
    }
    setFile(f);
    const reader = new FileReader();
    reader.onload = (e) => setPreview(e.target.result);
    reader.readAsDataURL(f);
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) validateAndSetFile(f);
  }, []);

  const onSubmit = (data) => {
    if (!file) { setFileError('File is required'); return; }
    const fd = new FormData();
    fd.append('file', file);
    Object.entries(data).forEach(([k, v]) => v && fd.append(k, v));
    mutation.mutate(fd);
  };

  const inputCls = `w-full px-3.5 py-2.5 rounded-xl text-sm border outline-none transition-all ${
    dark
      ? 'bg-white/5 border-white/10 text-white placeholder-slate-600 focus:border-indigo-500/60'
      : 'bg-slate-50 border-slate-200 text-slate-900 placeholder-slate-400 focus:border-indigo-400 focus:bg-white'
  }`;
  const labelCls = `block text-xs font-medium mb-1.5 ${dark ? 'text-slate-300' : 'text-slate-700'}`;
  const errorCls = 'text-rose-400 text-[11px] mt-1';

  return (
    <AppLayout>
      <div className="max-w-2xl">
        <div className="mb-6">
          <h1 className={`text-xl font-bold ${dark ? 'text-white' : 'text-slate-900'}`} style={{ fontFamily: 'var(--font-display)' }}>
            Upload Content
          </h1>
          <p className={`text-xs mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>
            Fill in the details and upload your educational content
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          {/* File Upload */}
          <div>
            <label className={labelCls}>Content File *</label>
            {!preview ? (
              <div
                onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                onDragLeave={() => setDragging(false)}
                onDrop={onDrop}
                onClick={() => fileRef.current.click()}
                className={`relative border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all ${
                  dragging ? 'dropzone-active' : ''
                } ${
                  dark
                    ? 'border-white/10 hover:border-indigo-500/50 hover:bg-indigo-500/5'
                    : 'border-slate-200 hover:border-indigo-400 hover:bg-indigo-50/50'
                }`}
              >
                <Upload size={28} className={`mx-auto mb-3 ${dark ? 'text-slate-500' : 'text-slate-400'}`} />
                <p className={`text-sm font-medium ${dark ? 'text-slate-400' : 'text-slate-600'}`}>
                  Drag & drop or <span className="text-indigo-400">click to upload</span>
                </p>
                <p className={`text-xs mt-1 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
                  JPG, PNG, GIF · Max 10MB
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif"
                  className="hidden"
                  onChange={(e) => e.target.files[0] && validateAndSetFile(e.target.files[0])}
                />
              </div>
            ) : (
              <div className={`relative rounded-2xl overflow-hidden border ${dark ? 'border-white/10' : 'border-slate-200'}`}>
                <img src={preview} alt="Preview" className="w-full max-h-52 object-cover" />
                <div className={`flex items-center justify-between px-4 py-2.5 ${dark ? 'bg-white/5' : 'bg-slate-50'}`}>
                  <div className="flex items-center gap-2">
                    <Image size={13} className={dark ? 'text-slate-400' : 'text-slate-500'} />
                    <span className={`text-xs ${dark ? 'text-slate-400' : 'text-slate-600'}`}>{file.name}</span>
                    <span className={`text-[10px] ${dark ? 'text-slate-600' : 'text-slate-400'}`}>({formatFileSize(file.size)})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => { setFile(null); setPreview(null); }}
                    className={`p-1 rounded-lg ${dark ? 'text-slate-500 hover:text-rose-400 hover:bg-rose-400/10' : 'text-slate-400 hover:text-rose-500 hover:bg-rose-50'}`}
                  >
                    <X size={14} />
                  </button>
                </div>
              </div>
            )}
            {fileError && (
              <p className={`flex items-center gap-1 text-rose-400 text-[11px] mt-1`}>
                <AlertCircle size={10} /> {fileError}
              </p>
            )}
          </div>

          {/* Title */}
          <div>
            <label className={labelCls}>Title *</label>
            <input {...register('title')} className={`${inputCls} ${errors.title ? 'border-rose-500/60' : ''}`} placeholder="e.g. Quadratic Equations - Chapter 5" />
            {errors.title && <p className={errorCls}>{errors.title.message}</p>}
          </div>

          {/* Subject */}
          <div>
            <label className={labelCls}>Subject *</label>
            <select {...register('subject')} className={`${inputCls} ${errors.subject ? 'border-rose-500/60' : ''}`}>
              <option value="">Select subject...</option>
              {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
            </select>
            {errors.subject && <p className={errorCls}>{errors.subject.message}</p>}
          </div>

          {/* Description */}
          <div>
            <label className={labelCls}>Description</label>
            <textarea
              {...register('description')}
              rows={3}
              className={`${inputCls} resize-none`}
              placeholder="Brief description of the content..."
            />
          </div>

          {/* Time fields */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className={labelCls}>Start Time *</label>
              <input type="datetime-local" {...register('startTime')} className={`${inputCls} ${errors.startTime ? 'border-rose-500/60' : ''}`} />
              {errors.startTime && <p className={errorCls}>{errors.startTime.message}</p>}
            </div>
            <div>
              <label className={labelCls}>End Time *</label>
              <input type="datetime-local" {...register('endTime')} className={`${inputCls} ${errors.endTime ? 'border-rose-500/60' : ''}`} />
              {errors.endTime && <p className={errorCls}>{errors.endTime.message}</p>}
            </div>
          </div>

          {/* Rotation */}
          <div>
            <label className={labelCls}>Rotation Duration (seconds)</label>
            <input
              type="number"
              min="5"
              max="300"
              {...register('rotationDuration')}
              className={inputCls}
              placeholder="30"
            />
            <p className={`text-[10px] mt-1 ${dark ? 'text-slate-600' : 'text-slate-400'}`}>
              How long to display before rotating to next content (5–300 seconds)
            </p>
          </div>

          {/* Submit */}
          <div className="flex gap-3 pt-2">
            <button
              type="submit"
              disabled={mutation.isPending}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-indigo-500 text-white hover:bg-indigo-600 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? (
                <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              ) : (
                <Upload size={15} />
              )}
              {mutation.isPending ? 'Uploading...' : 'Upload Content'}
            </button>
            <button
              type="button"
              onClick={() => navigate(-1)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium border transition-all ${
                dark ? 'border-white/10 text-slate-400 hover:text-white hover:bg-white/5' : 'border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </AppLayout>
  );
}
