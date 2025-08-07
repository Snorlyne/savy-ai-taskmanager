import { createContext } from "react";
import type { ToastType } from "../types/toastTypes.type";

interface ToastContextProps {
    showToast: (message: string, type?: ToastType) => void;
}

export const ToastContext = createContext<ToastContextProps | undefined>(undefined);