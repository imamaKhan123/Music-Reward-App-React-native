import { create } from 'zustand';
import { haptics } from '../misc/haptics';

export type ToastVariant = 'success' | 'error' | 'info';

export interface Toast {
  id: string;
  message: string;
  variant: ToastVariant;
}

interface ToastStore {
  toasts: Toast[]; // support multiple toasts in a queue
  show: (message: string, opts?: { variant?: ToastVariant; durationMs?: number }) => string;
  hide: (id: string) => void;
  clear: () => void;
}

let timeoutMap: Record<string, ReturnType<typeof setTimeout>> = {};

export const useToastStore = create<ToastStore>((set, get) => ({
  toasts: [],

  show: (message, opts) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const variant = opts?.variant ?? 'info';
    const duration = opts?.durationMs ?? 2500;

    // Add new toast to the queue
    set({ toasts: [...get().toasts, { id, message, variant }] });

    // Trigger haptics based on variant
    try {
      if (variant === 'success') haptics.success();
      else if (variant === 'error') haptics.error();
      else haptics.light();
    } catch {}

    // Auto-hide after duration
    if (duration > 0) {
      timeoutMap[id] = setTimeout(() => {
        get().hide(id);
      }, duration);
    }

    return id;
  },

  hide: (id) => {
    // Clear timeout if exists
    if (timeoutMap[id]) {
      clearTimeout(timeoutMap[id]);
      delete timeoutMap[id];
    }

    // Remove the toast from the queue
    set({ toasts: get().toasts.filter((t) => t.id !== id) });
  },

  clear: () => {
    // Clear all timeouts
    Object.values(timeoutMap).forEach(clearTimeout);
    timeoutMap = {};

    // Clear all toasts
    set({ toasts: [] });
  },
}));
// Multiple toasts: supports a queue instead of a single toast.

// Safe haptics: triggers variant-specific feedback.

// Auto-hide: each toast disappears after durationMs.

// Manual hide / clear: you can remove a single toast or all at once.

// No memory leaks: timeouts are properly cleaned up.