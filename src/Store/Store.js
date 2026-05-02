import { create } from "zustand";
import { persist, devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

export const useCounterStore = create(
    
  persist(
    devtools(
      immer((set) => ({
        count: 0,

        incrementCount: () => {
          set((state) => {
            state.count++
            if (state.count > 15) {
              state.count = 15
            }
          })
        },
        decrementCount: () => {
          set((state) => {
            state.count--
            if (state.count < 0) {
              state.count = 0
            }
          })
        },
        resetCount: () => {
          set((state) => {
            state.count = 0
          })
        },
        incrementFiveCount: () => {
          set((state) =>{
            state.count += 5
            if (state.count > 15) {
              state.count = 15
            }
          })
        },
        decrementFiveCount: () => {
          set((state) => {
            state.count -= 5
            if (state.count < 0) {
              state.count = 0
            }
          })
        }
      }))
    ),
    
    {
      name: 'counter-store',
    }
  )
)