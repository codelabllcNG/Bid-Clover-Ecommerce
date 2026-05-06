import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

export const useBlogStore = create(
  devtools(
    persist(
      (set) => ({
        blogs: [],
        blogCategories: [],
        setBlogs: (newBlogs) => set({ blogs: newBlogs }),
        setBlogCategories: (categories) => set({ blogCategories: categories }),
      }),
      {
        name: "blogs",
        skipHydration: true,
      }
    )
  )
);
