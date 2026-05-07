import { updateContent, delay } from '../utils/mockData';

export const approvalService = {
  approveContent: async (contentId) => {
    await delay(700);
    updateContent(contentId, {
      status: 'approved',
      approvedAt: new Date().toISOString(),
      rejectionReason: null,
    });
    return { success: true };
  },

  rejectContent: async (contentId, reason) => {
    await delay(700);
    if (!reason || reason.trim().length < 5) {
      throw new Error('Rejection reason must be at least 5 characters.');
    }
    updateContent(contentId, {
      status: 'rejected',
      approvedAt: null,
      rejectionReason: reason.trim(),
    });
    return { success: true };
  },
};
