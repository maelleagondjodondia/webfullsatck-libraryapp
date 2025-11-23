// pages/Book.tsx (modifie ton fichier existant)
import React, { useEffect, useMemo } from 'react'
import '../styles/book.css'
import { useNavigate, useParams } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { type AppDispatch, type RootState } from '../redux/store'
import { fetchBookDetails } from '../redux/booksSlice'
import { addFavorite, removeFavorite, toggleFavorite } from '../redux/favoritesSlice'
import { FaArrowLeftLong } from 'react-icons/fa6'
import { FaStar as StarSolid } from 'react-icons/fa' // utilise FontAwesome (ou autre)

const Book: React.FC = () => {
  const navigate = useNavigate()
  const { id } = useParams<{ id: string }>()
  const dispatch: AppDispatch = useDispatch()
  const bookDetails = useSelector((state: RootState) => state.books.bookDetails)
  const favorites = useSelector((state: RootState) => state.favorites.items)

  useEffect(() => {
    if (id) dispatch(fetchBookDetails(id))
  }, [dispatch, id])

  // helper : savoir si ce livre est favori
  const isFavorite = useMemo(() => {
    if (!id) return false
    return favorites.some(b => b.id === id)
  }, [favorites, id])

  const handleToggleFavorite = () => {
    if (!bookDetails || !id) return
    const payload = {
      id,
      title: bookDetails.title ?? 'Untitled',
      cover: bookDetails.covers && bookDetails.covers.length > 0 ? bookDetails.covers[0] : null
    }
    // toggle via action
    dispatch(toggleFavorite(payload))
    // debug
    console.log('Toggled favorite:', payload, 'now favorite?', !isFavorite)
  }

  return (
    <div className="details-container">
      <button className="go-back-btn" onClick={() => navigate('/')}>
        <FaArrowLeftLong /> <span>Go Back</span>
      </button>

      <div className="book-details">
        <div className="book-img">
          {bookDetails?.covers && bookDetails.covers.length > 0 && (
            <img
              src={`https://covers.openlibrary.org/b/id/${bookDetails.covers[0]}-M.jpg`}
              alt={bookDetails.title}
            />
          )}
        </div>

        <div className="book-info">
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <h2 style={{ margin: 0 }}>{bookDetails?.title}</h2>

            <button
              className="fav-btn"
              onClick={handleToggleFavorite}
              aria-pressed={isFavorite}
              title={isFavorite ? 'Retirer des favoris' : 'Ajouter aux favoris'}
              style={{
                padding: '6px 10px',
                borderRadius: 8,
                border: 'none',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: 8
              }}
            >
              {/* Affiche une étoile remplie si favori, vide sinon */}
              <span style={{ fontSize: 16 }}>
                {isFavorite ? '⭐' : '☆'}
              </span>
              <span>{isFavorite ? 'Dans les favoris' : 'Ajouter aux favoris'}</span>
            </button>
          </div>

          <h4>{bookDetails?.subjects?.[0]}</h4>

          <p>
            {typeof bookDetails?.description === 'object' && bookDetails?.description !== null
              ? bookDetails.description.value
              : bookDetails?.description || 'No description found'}
          </p>
        </div>
      </div>
    </div>
  )
}

export default Book
