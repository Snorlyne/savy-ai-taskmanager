
import { useState, useCallback, type ReactNode } from 'react';
import '@styles/toastAlert.css';
import type { Toast } from '../interfaces/toast.interface';
import type { ToastType } from '../types/toastTypes.type';
import { ToastContext } from '../contexts/toastAlert.context';


interface ToastAlertProviderProps {
    children: ReactNode;
}

export const ToastAlertProvider = ({ children }: ToastAlertProviderProps) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const showToast = useCallback((message: string, type: ToastType = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message, type }]);
        setTimeout(() => {
            setToasts(prev => prev.filter(t => t.id !== id));
        }, 3500);
    }, []);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            <div className="toast-alert-container">
                {toasts.map(toast => (
                    <div
                        key={toast.id}
                        className={`toast-alert ${toast.type}`}
                    >
                        {toast.message}
                    </div>
                ))}
            </div>
        </ToastContext.Provider>
    );
};
