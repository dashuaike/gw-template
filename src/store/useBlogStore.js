import { create } from 'zustand'

export const useBlogStore = create((set) => ({
  likedPosts: [],
  toggleLike: (slug) =>
    set((s) => ({
      likedPosts: s.likedPosts.includes(slug)
        ? s.likedPosts.filter((id) => id !== slug)
        : [...s.likedPosts, slug],
    })),
}))
