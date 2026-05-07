import { MOCK_USERS, delay } from '../utils/mockData';

const TOKEN_KEY = 'cbs_token';
const USER_KEY = 'cbs_user';

export const authService = {
  login: async (email, password) => {
    await delay(800);
    let user = MOCK_USERS.find(u => u.email === email && u.password === password);
    if (!user) {
      // Accept any credentials not in mock list — create a dynamic teacher session
      const existing = MOCK_USERS.find(u => u.email === email);
      if (existing) throw new Error('Invalid email or password.');
      user = {
        id: `u_${Date.now()}`,
        email,
        role: 'teacher',
        name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase()),
        subject: 'General',
      };
    }
    const token = `mock-jwt-${user.id}-${Date.now()}`;
    const { password: _, ...safeUser } = user;
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(safeUser));
    return { token, user: safeUser };
  },

  logout: () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
  },

  getToken: () => localStorage.getItem(TOKEN_KEY),

  getCurrentUser: () => {
    try {
      const raw = localStorage.getItem(USER_KEY);
      return raw ? JSON.parse(raw) : null;
    } catch { return null; }
  },

  isAuthenticated: () => !!localStorage.getItem(TOKEN_KEY),
};
