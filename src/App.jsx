import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AuthProvider, useAuth } from './context/AuthContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { SidebarProvider } from './context/SidebarContext';
import ProtectedRoute from './components/ui/ProtectedRoute';

import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import UploadContent from './pages/teacher/UploadContent';
import MyContent from './pages/teacher/MyContent';
import PrincipalDashboard from './pages/principal/PrincipalDashboard';
import Approvals from './pages/principal/Approvals';
import AllContent from './pages/principal/AllContent';
import LivePage from './pages/public/LivePage';

const qc = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 10000, retry: 1, refetchOnWindowFocus: false },
  },
});

function AuthRedirect() {
  const { user } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  return <Navigate to={user.role === 'teacher' ? '/teacher' : '/principal'} replace />;
}

function ToastWrapper() {
  const { dark } = useTheme();
  return (
    <Toaster
      position="top-right"
      toastOptions={{
        style: {
          background: dark ? '#1a1a2e' : '#ffffff',
          color: dark ? '#e2e8f0' : '#1e293b',
          border: dark ? '1px solid rgba(255,255,255,0.08)' : '1px solid #e2e8f0',
          borderRadius: '12px',
          fontSize: '13px',
          fontFamily: 'var(--font-body)',
        },
        success: { iconTheme: { primary: '#6366f1', secondary: 'white' } },
        error: { iconTheme: { primary: '#f43f5e', secondary: 'white' } },
      }}
    />
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <SidebarProvider>
      <AuthProvider>
        <QueryClientProvider client={qc}>
          <BrowserRouter>
            <ToastWrapper />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/live/:teacherId" element={<LivePage />} />
              <Route path="/app" element={<AuthRedirect />} />
              <Route path="/teacher" element={<ProtectedRoute role="teacher"><TeacherDashboard /></ProtectedRoute>} />
              <Route path="/teacher/upload" element={<ProtectedRoute role="teacher"><UploadContent /></ProtectedRoute>} />
              <Route path="/teacher/content" element={<ProtectedRoute role="teacher"><MyContent /></ProtectedRoute>} />
              <Route path="/principal" element={<ProtectedRoute role="principal"><PrincipalDashboard /></ProtectedRoute>} />
              <Route path="/principal/approvals" element={<ProtectedRoute role="principal"><Approvals /></ProtectedRoute>} />
              <Route path="/principal/content" element={<ProtectedRoute role="principal"><AllContent /></ProtectedRoute>} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </BrowserRouter>
        </QueryClientProvider>
      </AuthProvider>
      </SidebarProvider>
    </ThemeProvider>
  );
}
