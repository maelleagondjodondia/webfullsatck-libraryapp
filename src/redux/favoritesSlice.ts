import type { PayloadAction } from '@reduxjs/toolkit'
import { createSlice } from '@reduxjs/toolkit'

export interface FavoriteBook {
  id: string
  title: string
  cover: number | null
}

export interface FavoritesState {
  items: FavoriteBook[]
}

// try to hydrate from localStorage
const persisted = typeof window !== 'undefined'
  ? localStorage.getItem('my_app_favorites')
  : null

const initialState: FavoritesState = persisted
  ? JSON.parse(persisted)
  : { items: [] }

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addFavorite(state, action: PayloadAction<FavoriteBook>) {
      const exists = state.items.some(b => b.id === action.payload.id)
      if (!exists) {
        state.items.push(action.payload)
      }
    },
    removeFavorite(state, action: PayloadAction<string>) {
      state.items = state.items.filter(b => b.id !== action.payload)
    },
    // helper: toggle favorite
    toggleFavorite(state, action: PayloadAction<FavoriteBook>) {
      const exists = state.items.some(b => b.id === action.payload.id)
      if (exists) {
        state.items = state.items.filter(b => b.id !== action.payload.id)
      } else {
        state.items.push(action.payload)
      }
    },
    clearFavorites(state) {
      state.items = []
    }
  }
})

export const { addFavorite, removeFavorite, toggleFavorite, clearFavorites } = favoritesSlice.actions
export default favoritesSlice.reducer
