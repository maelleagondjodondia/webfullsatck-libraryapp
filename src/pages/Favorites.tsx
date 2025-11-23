// pages/Favorites.tsx
import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeFavorite } from '../redux/favoritesSlice'
import { useNavigate } from 'react-router-dom'
import type { AppDispatch, RootState } from '../redux/store'

const Favorites: React.FC = () => {
  const dispatch: AppDispatch = useDispatch()
  const navigate = useNavigate()
  const favorites = useSelector((state: RootState) => state.favorites.items)

  if (!favorites || favorites.length === 0) {
    return (
      <div className="favorites-container">
        <h2>⭐ Mes Favoris</h2>
        <p>Aucun favori pour le moment.</p>
      </div>
    )
  }

  return (
    <div className="favorites-container">
      <h2>⭐ Mes Favoris ({favorites.length})</h2>

      <div className="fav-list" style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
        {favorites.map(book => (
          <div key={book.id} className="fav-item" style={{ width: 150, textAlign: 'center' }}>
            <div
              style={{ cursor: 'pointer' }}
              onClick={() => navigate(`/book/${book.id}`)}
            >
              {book.cover ? (
                <img
                  src={`https://covers.openlibrary.org/b/id/${book.cover}-M.jpg`}
                  alt={book.title}
                  style={{ width: '100%', borderRadius: 8 }}
                />
              ) : (
                <div style={{
                  width: '100%', height: 220, display: 'flex', alignItems: 'center',
                  justifyContent: 'center', borderRadius: 8, background: '#eee'
                }}>
                  No image
                </div>
              )}
              <h4 style={{ margin: '8px 0 4px' }}>{book.title}</h4>
            </div>

            <div>
              <button
                onClick={() => dispatch(removeFavorite(book.id))}
                style={{
                  padding: '6px 8px',
                  borderRadius: 8,
                  border: 'none',
                  cursor: 'pointer'
                }}
              >
                ❌ Retirer
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Favorites
