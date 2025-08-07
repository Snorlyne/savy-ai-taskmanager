import { useContext } from "react";
import { ToastContext } from "../contexts/toastAlert.context";

export const useToast = () => {
    const ctx = useContext(ToastContext);
    if (!ctx) throw new Error('useToast debe usarse dentro de ToastAlertProvider');
    return ctx;
};