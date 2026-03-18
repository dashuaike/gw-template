import { create } from 'zustand'

export const useThemeStore = create((set) => ({
  fontSize: 16,
  darkMode: false,
  increaseFontSize: () =>
    set((s) => ({ fontSize: Math.min(s.fontSize + 2, 24) })),
  decreaseFontSize: () =>
    set((s) => ({ fontSize: Math.max(s.fontSize - 2, 12) })),
  resetFontSize: () => set({ fontSize: 16 }),
  toggleDarkMode: () => set((s) => ({ darkMode: !s.darkMode })),
}))
