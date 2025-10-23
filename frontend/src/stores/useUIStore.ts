import { create } from 'zustand';

export interface UIState {
    // Sidebar state
    isSidebarCollapsed: boolean;
    // Co-pilot state
    isCoPilotCollapsed: boolean;
    // Mobile state
    isMobile: boolean;
    // Active co-pilot mode
    coPilotMode: 'ASK' | 'ACT' | 'REVIEW';
    // Current page
    currentPage: string;

    // Actions
    toggleSidebar: () => void;
    toggleCoPilot: () => void;
    setCoPilotMode: (mode: 'ASK' | 'ACT' | 'REVIEW') => void;
    setCurrentPage: (page: string) => void;
    setIsMobile: (isMobile: boolean) => void;
}

export const useUIStore = create<UIState>(set => ({
    isSidebarCollapsed: false,
    isCoPilotCollapsed: false,
    isMobile: false,
    coPilotMode: 'ASK',
    currentPage: 'dashboard',

    toggleSidebar: () => set(state => ({ isSidebarCollapsed: !state.isSidebarCollapsed })),

    toggleCoPilot: () => set(state => ({ isCoPilotCollapsed: !state.isCoPilotCollapsed })),

    setCoPilotMode: mode => set(() => ({ coPilotMode: mode })),

    setCurrentPage: page => set(() => ({ currentPage: page })),

    setIsMobile: isMobile => set(() => ({ isMobile }))
}));
