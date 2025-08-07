import type { ToastType } from "../types/toastTypes.type";

export interface Toast {
    id: number;
    message: string;
    type: ToastType;
}