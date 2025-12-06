import { create } from 'zustand'

export const useUIStore = create((set) => ({
    // Sidebar state
    sidebarCollapsed: false,
    mobileSidebarOpen: false,

    // Dark mode state
    darkMode: false,

    // Actions
    toggleSidebar: () => set((state) => ({
        sidebarCollapsed: !state.sidebarCollapsed
    })),

    toggleMobileSidebar: () => set((state) => ({
        mobileSidebarOpen: !state.mobileSidebarOpen
    })),

    closeMobileSidebar: () => set({ mobileSidebarOpen: false }),

    toggleDarkMode: () => set((state) => ({
        darkMode: !state.darkMode
    })),

    setDarkMode: (value) => set({ darkMode: value })
}))