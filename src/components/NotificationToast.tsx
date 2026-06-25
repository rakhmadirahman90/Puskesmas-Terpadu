import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

export interface ToastItem {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
  title?: string;
}

interface NotificationToastProps {
  toasts: ToastItem[];
  onClose: (id: string) => void;
}

export default function NotificationToast({ toasts, onClose }: NotificationToastProps) {
  return (
    <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 max-w-sm w-[90%] pointer-events-none">
      <AnimatePresence>
        {toasts.map((toast) => {
          const isSuccess = toast.type === 'success';
          const isError = toast.type === 'error';

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.9, x: 50 }}
              animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
              exit={{ opacity: 0, y: 20, scale: 0.85, x: 50, transition: { duration: 0.15 } }}
              className={`p-4 rounded-xl shadow-lg border pointer-events-auto flex items-start gap-3 backdrop-blur-md ${
                isSuccess
                  ? 'bg-emerald-50/95 border-emerald-200 text-emerald-900 shadow-emerald-500/10'
                  : isError
                  ? 'bg-rose-50/95 border-rose-200 text-rose-950 shadow-rose-500/10'
                  : 'bg-indigo-50/95 border-indigo-200 text-indigo-950 shadow-indigo-500/10'
              }`}
            >
              {/* Icon Based on Type */}
              <div className="shrink-0 mt-0.5">
                {isSuccess && <CheckCircle className="h-5 w-5 text-emerald-600" />}
                {isError && <AlertCircle className="h-5 w-5 text-rose-600" />}
                {!isSuccess && !isError && <Info className="h-5 w-5 text-indigo-600" />}
              </div>

              {/* Text content */}
              <div className="flex-1 space-y-1">
                {toast.title && (
                  <h4 className="text-xs font-black tracking-tight uppercase font-mono">
                    {toast.title}
                  </h4>
                )}
                <p className="text-xs font-medium leading-relaxed">{toast.message}</p>
              </div>

              {/* Close Button */}
              <button
                onClick={() => onClose(toast.id)}
                className="shrink-0 text-slate-400 hover:text-slate-600 p-0.5 rounded-full hover:bg-slate-200/50 transition-colors"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
