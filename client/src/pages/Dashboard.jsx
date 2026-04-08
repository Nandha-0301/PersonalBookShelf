import React, { useState, useEffect, useCallback } from 'react';
import { FaSearch, FaBookReader, FaFileCsv, FaFileCode, FaPlus } from 'react-icons/fa';
import toast, { Toaster } from 'react-hot-toast';
import BookCard from '../components/BookCard';
import BookModal from '../components/BookModal';
import * as api from '../services/api';
import { exportToCSV, exportToJSON } from '../utils/exportUtils';

const GENRES = ['All', 'Fiction', 'Non-Fiction', 'Mystery', 'Sci-Fi', 'Biography', 'Self-Help', 'Other'];
const STATUSES = ['All', 'Want to Read', 'Reading', 'Completed'];

const Dashboard = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', genre: 'All', status: 'All' });
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      const queryParams = {};
      if (filters.search) queryParams.search = filters.search;
      if (filters.genre !== 'All') queryParams.genre = filters.genre;
      if (filters.status !== 'All') queryParams.status = filters.status;
      
      const data = await api.getBooks(queryParams);
      setBooks(data);
    } catch (error) {
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => fetchBooks(), 300);
    return () => clearTimeout(timer);
  }, [fetchBooks]);

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSaveBook = async (bookData) => {
    try {
      if (editingBook) {
        await api.updateBook(editingBook.id, bookData);
        toast.success('Book updated successfully', { icon: '👏' });
      } else {
        await api.createBook(bookData);
        toast.success('Book added successfully', { icon: '🎉' });
      }
      setIsModalOpen(false);
      setEditingBook(null);
      fetchBooks();
    } catch (error) {
      toast.error(editingBook ? 'Failed to update book' : 'Failed to add book');
    }
  };

  const handleDeleteBook = async (book) => {
    if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
      try {
        await api.deleteBook(book.id);
        toast.success('Book deleted');
        fetchBooks();
      } catch (error) {
        toast.error('Failed to delete book');
      }
    }
  };

  const openAddModal = () => {
    setEditingBook(null);
    setIsModalOpen(true);
  };

  const openEditModal = (book) => {
    setEditingBook(book);
    setIsModalOpen(true);
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'n' && (e.ctrlKey || e.metaKey)) {
        e.preventDefault();
        openAddModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleAdd = () => openAddModal();
    window.addEventListener('open-add-book', handleAdd);
    return () => window.removeEventListener('open-add-book', handleAdd);
  }, []);

  const metrics = {
    total: books.length,
    reading: books.filter(b => b.status === 'Reading').length,
    completed: books.filter(b => b.status === 'Completed').length,
    wantToRead: books.filter(b => b.status === 'Want to Read').length,
  };

  return (
    <div className="space-y-8 pb-12">
      <Toaster position="bottom-right" toastOptions={{ className: 'dark:bg-gray-800 dark:text-white' }} />
      
      <div className="relative overflow-hidden rounded-3xl bg-white/80 dark:bg-slate-900/80 border border-white/60 dark:border-slate-800 shadow-xl p-6 md:p-8">
        <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
          <div className="absolute -top-16 right-0 h-40 w-40 rounded-full bg-blue-400/30 blur-3xl" />
          <div className="absolute -bottom-10 left-10 h-32 w-32 rounded-full bg-fuchsia-400/30 blur-3xl" />
        </div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-blue-600 dark:text-blue-400 mb-2">
              Your Library
            </p>
            <h2 className="text-3xl md:text-4xl font-semibold text-slate-900 dark:text-white">
              Curate your reading universe
            </h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2 max-w-xl">
              Track progress, keep notes, and stay inspired with a premium personal library experience.
            </p>
          </div>
          <button
            onClick={openAddModal}
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition shadow-md"
          >
            <FaPlus className="text-sm" />
            <span>Add Book</span>
          </button>
        </div>
      </div>

      {/* Metrics Header */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-white/90 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800">
          <p className="text-slate-500 dark:text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2">Total</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{metrics.total}</p>
          <div className="mt-3 h-1.5 w-10 rounded-full bg-slate-300 dark:bg-slate-700" />
        </div>
        <div className="bg-white/90 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800">
          <p className="text-blue-600 dark:text-blue-400 text-xs font-semibold uppercase tracking-wider mb-2">Reading</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{metrics.reading}</p>
          <div className="mt-3 h-1.5 w-10 rounded-full bg-blue-400/70" />
        </div>
        <div className="bg-white/90 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800">
          <p className="text-emerald-600 dark:text-emerald-400 text-xs font-semibold uppercase tracking-wider mb-2">Completed</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{metrics.completed}</p>
          <div className="mt-3 h-1.5 w-10 rounded-full bg-emerald-400/70" />
        </div>
        <div className="bg-white/90 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800">
          <p className="text-fuchsia-600 dark:text-fuchsia-400 text-xs font-semibold uppercase tracking-wider mb-2">Want to Read</p>
          <p className="text-3xl font-bold text-slate-900 dark:text-white">{metrics.wantToRead}</p>
          <div className="mt-3 h-1.5 w-10 rounded-full bg-fuchsia-400/70" />
        </div>
      </div>

      {/* Controls Container */}
      <div className="bg-white/80 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800 flex flex-col md:flex-row gap-4 items-center justify-between backdrop-blur-xl">
        <div className="flex-1 w-full flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              name="search"
              placeholder="Search by title or author..."
              value={filters.search}
              onChange={handleFilterChange}
              className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 pl-9 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
            />
          </div>
          <select
            name="genre"
            value={filters.genre}
            onChange={handleFilterChange}
            className="w-full sm:w-48 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
          >
            {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
          <select
            name="status"
            value={filters.status}
            onChange={handleFilterChange}
            className="w-full sm:w-48 border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-slate-100"
          >
            {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        
        <div className="flex w-full md:w-auto items-center gap-3">
          <button
            onClick={() => exportToCSV(books)}
            className="inline-flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg hover:bg-slate-800 transition shadow-sm dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200"
          >
            <FaFileCsv className="text-sm" /> CSV
          </button>
          <button
            onClick={() => exportToJSON(books)}
            className="inline-flex items-center gap-2 bg-white text-slate-900 px-4 py-2 rounded-lg hover:bg-slate-100 transition border border-slate-200 dark:bg-slate-900 dark:text-white dark:border-slate-700 dark:hover:bg-slate-800"
          >
            <FaFileCode className="text-sm" /> JSON
          </button>
        </div>
      </div>

      {/* Book Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white/90 dark:bg-slate-900/80 p-4 rounded-2xl shadow-lg border border-white/60 dark:border-slate-800 animate-pulse h-[220px] flex flex-col">
              <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-md w-3/4 mb-4"></div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-1/2 mb-6"></div>
              <div className="flex gap-2 mb-4">
                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-20"></div>
                <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-full w-16"></div>
              </div>
              <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-md w-24 mt-auto"></div>
            </div>
          ))}
        </div>
      ) : books.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 px-1">
          {books.map((book) => (
            <BookCard 
              key={book.id} 
              book={book} 
              onEdit={openEditModal} 
              onDelete={handleDeleteBook}
            />
          ))}
        </div>
      ) : (
        <div className="bg-white/90 dark:bg-slate-900/80 p-10 rounded-3xl shadow-xl border border-white/60 dark:border-slate-800 text-center flex flex-col items-center justify-center">
          <div className="bg-gradient-to-tr from-blue-500 to-fuchsia-500 p-5 rounded-2xl mb-6 text-white shadow-lg">
            <FaBookReader className="text-5xl" />
          </div>
          <h3 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">Empty Bookshelf</h3>
          <p className="text-slate-600 dark:text-slate-300 max-w-md mb-6">
            {filters.search || filters.genre !== 'All' || filters.status !== 'All' 
              ? "We couldn't find any books matching your current filters. Try adjusting them."
              : "Your library is entirely empty. Start your reading journey by adding your first book!"}
          </p>
          <button
            onClick={openAddModal}
            className="bg-blue-600 text-white px-5 py-2.5 rounded-full hover:bg-blue-700 transition shadow-md"
          >
            Add Your First Book
          </button>
        </div>
      )}

      <BookModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={handleSaveBook} 
        book={editingBook} 
      />
    </div>
  );
};

export default Dashboard;
