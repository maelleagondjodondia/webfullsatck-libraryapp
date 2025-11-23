import React, { useEffect } from 'react'
import { useSelector } from 'react-redux'
import BookList from '../components/BookList'
import type { RootState } from '../redux/store'
import Loading from '../components/Loading'

const SearchResults: React.FC = () => {

    const {searchResults, loading, error} = useSelector((state: RootState) => state.books)

    useEffect(() => {
        window.scrollTo({top: 650, behavior: "smooth"})
    })

  return (
    <div className="home-section">
        <div className="home-container">
            <div className="books">
                <div className="home-title">
                    <h3>Search Results</h3>
                </div>
                {loading ? <Loading /> : error ? <div className="error-message">{error}</div> : <BookList books={searchResults.slice(0, 16)}/>}
            </div>
        </div>
    </div>
  )
}

export default SearchResults