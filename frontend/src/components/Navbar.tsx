import { Link, useNavigate } from 'react-router-dom';
import { FiSun, FiMoon, FiMenu, FiPlus, FiSearch } from 'react-icons/fi';
import { useTheme } from '../context/ThemeContext';
import { useState } from 'react';

interface NavbarProps {
  onMenuClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onMenuClick }) => {
  const { toggleTheme, isDark } = useTheme();
  const navigate = useNavigate();
  const [search, setSearch] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (search.trim()) {
      navigate(`/notes?keyword=${encodeURIComponent(search.trim())}`);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 h-16 z-30 border-b
                       border-gray-200 dark:border-dark-border
                       bg-white/80 dark:bg-dark-card/80 backdrop-blur-sm
                       flex items-center px-4 gap-4">
      {/* Menu Toggle */}
      <button
        onClick={onMenuClick}
        className="lg:hidden p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-hover
                   text-gray-600 dark:text-gray-400 transition-colors"
        aria-label="Toggle menu"
      >
        <FiMenu className="w-5 h-5" />
      </button>

      {/* Logo */}
      <Link to="/" className="flex items-center gap-2 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-500 to-purple-600
                        flex items-center justify-center shadow-glow-sm">
          <span className="text-white font-bold text-sm">DN</span>
        </div>
        <span className="font-bold text-lg hidden sm:block
                         bg-gradient-to-r from-primary-500 to-purple-500 bg-clip-text text-transparent">
          DevNotes
        </span>
      </Link>

      {/* Global Search */}
      <form onSubmit={handleSearch} className="flex-1 max-w-md mx-auto">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            id="global-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search notes..."
            className="w-full pl-9 pr-4 py-2 rounded-xl text-sm
                       bg-gray-100 dark:bg-dark-surface border border-transparent
                       focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500
                       text-gray-800 dark:text-gray-200 placeholder-gray-400
                       transition-all duration-200"
          />
        </div>
      </form>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <Link
          to="/notes/create"
          className="flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium
                     bg-primary-600 hover:bg-primary-700 text-white shadow-glow-sm
                     transition-all duration-200 hover:shadow-glow"
        >
          <FiPlus className="w-4 h-4" />
          <span className="hidden sm:block">New Note</span>
        </Link>

        <button
          onClick={toggleTheme}
          id="theme-toggle"
          className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-dark-hover
                     text-gray-600 dark:text-gray-400 transition-colors"
          aria-label="Toggle theme"
        >
          {isDark ? <FiSun className="w-5 h-5" /> : <FiMoon className="w-5 h-5" />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
