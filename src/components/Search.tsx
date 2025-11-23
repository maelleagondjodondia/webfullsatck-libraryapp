import React, { useState } from 'react'
import '../styles/search.css'
import { FaSearch } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import type { AppDispatch } from '../redux/store'
import { useDispatch } from 'react-redux'
import { fetchSearchResults } from '../redux/booksSlice'

const Search: React.FC = () => {

  const [query, setQuery] = useState("")
  const navigate = useNavigate()
  const dispatch:AppDispatch = useDispatch()

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if(query.trim()) {
      dispatch(fetchSearchResults(query))
      navigate("/Search")
      setQuery("")
    }
  }

  return (
    <div className="search-section">
        <div className="search-container">
            <form onSubmit={handleSearch}>
                <div className="form-container"></div>
                <input type="text" placeholder="Recherchez un livre..." value={query} onChange={(e) => setQuery(e.target.value)}/>
                <button type="submit">
                    <FaSearch />
                </button>
            </form>
        </div>
    </div>
  )
}

export default Search