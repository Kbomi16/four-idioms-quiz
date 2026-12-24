import { create } from 'zustand'

type ExampleState = {
  example: number
  increase: () => void
  decrease: () => void
  reset: () => void
}

export const useExampleStore = create<ExampleState>((set) => ({
  example: 0,
  increase: () => set((s) => ({ example: s.example + 1 })),
  decrease: () => set((s) => ({ example: s.example - 1 })),
  reset: () => set({ example: 0 }),
}))
