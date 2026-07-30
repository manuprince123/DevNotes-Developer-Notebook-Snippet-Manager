import React, {
  createContext,
  useCallback,
  useContext,
  useState,
} from 'react';
import type { Toast, ToastType } from '../types/note';
import { FiCheckCircle, FiAlertCircle, FiAlertTriangle, FiInfo, FiX } from 'react-icons/fi';

interface ToastContextValue {
  toasts: Toast[];
  addToast: (message: string, type?: ToastType) => void;
  removeToast: (id: string) => void;
  success: (message: string) => void;
  error: (message: string) => void;
  warning: (message: string) => void;
  info: (message: string) => void;
}

const ToastContext = createContext<ToastContextValue | undefined>(undefined);

const toastIcons: Record<ToastType, React.ReactNode> = {
  success: <FiCheckCircle className="w-5 h-5 text-green-400" />,
  error:   <FiAlertCircle className="w-5 h-5 text-red-400" />,
  warning: <FiAlertTriangle className="w-5 h-5 text-yellow-400" />,
  info:    <FiInfo className="w-5 h-5 text-blue-400" />,
};

const toastStyles: Record<ToastType, string> = {
  success: 'border-l-4 border-green-500 bg-gray-900/95 dark:bg-gray-900/95',
  error:   'border-l-4 border-red-500 bg-gray-900/95 dark:bg-gray-900/95',
  warning: 'border-l-4 border-yellow-500 bg-gray-900/95 dark:bg-gray-900/95',
  info:    'border-l-4 border-blue-500 bg-gray-900/95 dark:bg-gray-900/95',
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addToast = useCallback(
    (message: string, type: ToastType = 'info') => {
      const id = Date.now().toString();
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 4000);
    },
    [removeToast]
  );

  const success = useCallback((m: string) => addToast(m, 'success'), [addToast]);
  const error   = useCallback((m: string) => addToast(m, 'error'),   [addToast]);
  const warning = useCallback((m: string) => addToast(m, 'warning'), [addToast]);
  const info    = useCallback((m: string) => addToast(m, 'info'),    [addToast]);

  return (
    <ToastContext.Provider value={{ toasts, addToast, removeToast, success, error, warning, info }}>
      {children}
      {/* Toast Container */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3 max-w-sm">
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={`flex items-center gap-3 px-4 py-3 rounded-lg shadow-2xl text-white
                        backdrop-blur-sm animate-slide-in ${toastStyles[toast.type]}`}
          >
            {toastIcons[toast.type]}
            <span className="text-sm font-medium flex-1">{toast.message}</span>
            <button
              onClick={() => removeToast(toast.id)}
              className="text-gray-400 hover:text-white transition-colors ml-2"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
};

export const useToast = (): ToastContextValue => {
  const context = useContext(ToastContext);
  if (!context) throw new Error('useToast must be used within ToastProvider');
  return context;
};
