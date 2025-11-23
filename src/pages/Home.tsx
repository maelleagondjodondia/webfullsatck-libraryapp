import React, { useEffect } from 'react'
import type { AppDispatch, RootState } from '../redux/store'
import { useDispatch, useSelector } from 'react-redux'
import { fetchBooksByCategory } from '../redux/booksSlice'
import BookList from '../components/BookList'
import '../styles/home.css'
import { useNavigate } from 'react-router-dom'

const Home: React.FC = () => {
    const dispatch: AppDispatch = useDispatch()
    const booksByCategory = useSelector((state: RootState) => state.books.booksByCategory)
    const navigate = useNavigate()
    const count = useSelector((s: RootState) => s.favorites.items.length)


    useEffect(() => {
        const categories = ["Fiction", "Mystery", "Romance", "Fantasy"]
        categories.forEach((category) => {
            if(!booksByCategory[category]) {
                dispatch(fetchBooksByCategory(category))
            }
        })
    }, [dispatch, booksByCategory])

  return (
    <>
    <nav style={{ display: 'flex', gap: 12, padding: 12 }}>
      <button onClick={() => navigate('/')}>Accueil</button>
      <button onClick={() => navigate('/favorites')}>
        ⭐ Mes Favoris {count > 0 && <span>({count})</span>}
      </button>
    </nav>
    <div className="home-section">
        <div className="home-container">
            {Object.keys(booksByCategory).map((category, categoryIndex) => {
                const books = booksByCategory[category]
                return (
                    <div className="books" key={categoryIndex}>
                        <h3 className="category-title">{category}</h3>
                        <BookList books={books.slice(0, 4)} />
                    </div>
                    
                )
            })}
        </div>
    </div>
    </>
    
  )
}

export default Home