import { useState } from 'react';
import './App.css';
import Header from './components/Header';
import Home from './pages/Home';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SearchResults from './pages/SearchResults';
import Book from './pages/Book';
import Favorites from './pages/Favorites';

function App() {
  const [darkMode, setDarkMode] = useState<boolean>(false);

  const toggleDarkMode = (): void => {
    setDarkMode(!darkMode);
  };

    return (
      <div className={darkMode ? 'dark' : 'light'}>
        <Router>
          <Header darkMode={darkMode} toggleDarkMode={toggleDarkMode} />
          <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/search' element={<SearchResults />} />
            <Route path='/works/:id' element={<Book />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </Router>
      </div>  );
}

export default App;
