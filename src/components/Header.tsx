import React from 'react';
import '../styles/header.css';
import Search from './Search';
import Categories from './Categories';

interface HeaderProps {
  darkMode: boolean;
  toggleDarkMode: () => void;
}

const Header: React.FC<HeaderProps> = ({ darkMode, toggleDarkMode }) => {
  return (
    <div className='header-section'>
      <div className='header-container'>
        <h2>LIBRAIRIE : BOOK-APP</h2> {/* Titre du logo */}
        
        {/* Bouton Dark Mode */}
        <button onClick={toggleDarkMode}>
          {darkMode ? 'Light Mode' : 'Dark Mode'}
        </button>

        <Search />
        <Categories />
      </div>
    </div>
  );
};

export default Header;
