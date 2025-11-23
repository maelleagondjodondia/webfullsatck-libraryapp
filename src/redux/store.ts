import { configureStore } from "@reduxjs/toolkit";
import booksReducer from './booksSlice'
import favoritesReducer from './favoritesSlice'

const store = configureStore({
    reducer: {
        books: booksReducer,
        favorites: favoritesReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch
store.subscribe(() => {
  const state = store.getState()
  try {
    const toPersist = {
      items: state.favorites.items
    }
    localStorage.setItem('my_app_favorites', JSON.stringify(toPersist))
  } catch (e) {
  
  }
})

export default store

