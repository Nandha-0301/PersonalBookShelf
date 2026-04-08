import React from 'react';
import { FaBook, FaMoon, FaSun, FaPlus } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const Navbar = ({ darkMode, toggleDarkMode }) => {
  const triggerAddBook = () => {
    window.dispatchEvent(new CustomEvent('open-add-book'));
  };

  return (
    <header className="sticky top-0 z-50 backdrop-blur-xl bg-white/80 dark:bg-slate-900/80 border-b border-white/60 dark:border-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4">
        <div className="px-6 py-4 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3">
            <span className="h-10 w-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-indigo-500 to-fuchsia-500 text-white grid place-items-center shadow-md">
              <FaBook className="text-xl" />
            </span>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-tight">
                BookShelf
              </h1>
              <p className="text-xs text-slate-500 dark:text-slate-400">Personal Book Library</p>
            </div>
          </Link>
          <div className="flex items-center space-x-2 sm:space-x-3">
            <button
              onClick={toggleDarkMode}
              className="inline-flex items-center gap-2 px-3 py-2 rounded-full border border-slate-200 dark:border-slate-700 bg-white/70 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition shadow-sm"
              aria-label="Toggle Dark Mode"
            >
              {darkMode ? <FaSun className="text-lg text-amber-400" /> : <FaMoon className="text-lg" />}
              <span className="hidden sm:inline text-sm font-medium">
                {darkMode ? 'Light' : 'Dark'}
              </span>
            </button>
            <button
              onClick={triggerAddBook}
              className="hidden sm:inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition shadow-md"
            >
              <FaPlus className="text-sm" />
              <span>Add Book</span>
            </button>
            <button
              onClick={triggerAddBook}
              className="sm:hidden inline-flex items-center justify-center bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700 transition shadow-md"
            >
              <FaPlus className="text-sm" />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
