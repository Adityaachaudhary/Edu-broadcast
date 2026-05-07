import { MOCK_CONTENT, addContent, delay, MOCK_USERS } from '../utils/mockData';
import { generateId } from '../utils/helpers';
import { authService } from './auth.service';

export const contentService = {
  // Teacher: get own content
  getMyContent: async () => {
    await delay();
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Not authenticated');
    return MOCK_CONTENT.filter(c => c.teacherId === user.id);
  },

  // Get all content (principal)
  getAllContent: async ({ status = '', search = '' } = {}) => {
    await delay();
    let results = [...MOCK_CONTENT];
    if (status) results = results.filter(c => c.status === status);
    if (search) {
      const q = search.toLowerCase();
      results = results.filter(c =>
        c.title.toLowerCase().includes(q) ||
        c.subject.toLowerCase().includes(q) ||
        c.teacherName.toLowerCase().includes(q)
      );
    }
    return results;
  },

  // Get pending content (principal)
  getPendingContent: async () => {
    await delay();
    return MOCK_CONTENT.filter(c => c.status === 'pending');
  },

  // Get stats (works for both roles)
  getStats: async (teacherId = null) => {
    await delay(400);
    const data = teacherId ? MOCK_CONTENT.filter(c => c.teacherId === teacherId) : MOCK_CONTENT;
    return {
      total: data.length,
      pending: data.filter(c => c.status === 'pending').length,
      approved: data.filter(c => c.status === 'approved').length,
      rejected: data.filter(c => c.status === 'rejected').length,
    };
  },

  // Upload new content
  uploadContent: async (formData) => {
    await delay(1200);
    const user = authService.getCurrentUser();
    if (!user) throw new Error('Not authenticated');

    const file = formData.get('file');
    if (!file) throw new Error('No file provided');

    // Validate file type
    const allowedTypes = ['image/jpeg', 'image/png', 'image/gif'];
    if (!allowedTypes.includes(file.type)) throw new Error('Invalid file type. Only JPG, PNG, GIF allowed.');

    // Validate file size (10MB)
    if (file.size > 10 * 1024 * 1024) throw new Error('File size exceeds 10MB limit.');

    // Simulate a presigned URL upload & get back a URL
    const fileUrl = URL.createObjectURL(file);

    const newItem = {
      id: generateId(),
      teacherId: user.id,
      teacherName: user.name,
      title: formData.get('title'),
      subject: formData.get('subject'),
      description: formData.get('description') || '',
      fileUrl,
      fileType: file.type,
      fileName: file.name,
      fileSize: file.size,
      status: 'pending',
      startTime: formData.get('startTime'),
      endTime: formData.get('endTime'),
      rotationDuration: parseInt(formData.get('rotationDuration') || '30'),
      createdAt: new Date().toISOString(),
      approvedAt: null,
      rejectionReason: null,
    };

    addContent(newItem);
    return newItem;
  },

  // Public: get live content for a teacher
  getLiveContent: async (teacherId) => {
    await delay();
    const now = new Date();
    return MOCK_CONTENT.filter(c => {
      if (c.teacherId !== teacherId || c.status !== 'approved') return false;
      try {
        const start = new Date(c.startTime);
        const end = new Date(c.endTime);
        return now >= start && now <= end;
      } catch { return false; }
    });
  },

  // Get teacher list (for public page)
  getTeachers: async () => {
    await delay(400);
    return MOCK_USERS.filter(u => u.role === 'teacher').map(({ password: _, ...u }) => u);
  },
};
