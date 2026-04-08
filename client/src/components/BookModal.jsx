import React, { useState, useEffect } from 'react';
import StarRating from './StarRating';
import { FaTimes } from 'react-icons/fa';

const GENRES = ['Fiction', 'Non-Fiction', 'Mystery', 'Sci-Fi', 'Biography', 'Self-Help', 'Other'];
const STATUSES = ['Want to Read', 'Reading', 'Completed'];

const BookModal = ({ isOpen, onClose, onSave, book }) => {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    genre: 'Fiction',
    status: 'Want to Read',
    rating: 0,
  });

  useEffect(() => {
    if (book) {
      setFormData({
        title: book.title || '',
        author: book.author || '',
        genre: book.genre || 'Fiction',
        status: book.status || 'Want to Read',
        rating: typeof book.rating === 'number' ? book.rating : 0,
      });
    } else {
      setFormData({
        title: '',
        author: '',
        genre: 'Fiction',
        status: 'Want to Read',
        rating: 0,
      });
    }
  }, [book, isOpen]);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRatingChange = (newRating) => {
    setFormData(prev => ({ ...prev, rating: newRating }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center p-4">
      <div 
        className="bg-white dark:bg-slate-900 p-0 sm:p-2 rounded-3xl shadow-2xl w-full max-w-md overflow-hidden border border-white/60 dark:border-slate-800" 
        onClick={(e) => e.stopPropagation()}
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500" />
        <div className="flex justify-between items-center p-5 border-b border-slate-100 dark:border-slate-800">
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">
            {book ? 'Edit Book' : 'Add New Book'}
          </h2>
          <button 
            onClick={onClose} 
            className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition"
          >
            <FaTimes />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Title <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="title" 
              value={formData.title} 
              onChange={handleChange} 
              className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-white"
              placeholder="e.g. 1984"
              required 
              maxLength={150}
            />
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">
              Author <span className="text-red-500">*</span>
            </label>
            <input 
              type="text" 
              name="author" 
              value={formData.author} 
              onChange={handleChange} 
              className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-white"
              placeholder="e.g. George Orwell"
              required 
              maxLength={100}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Genre</label>
              <select 
                name="genre" 
                value={formData.genre} 
                onChange={handleChange} 
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-white cursor-pointer"
              >
                {GENRES.map(g => <option key={g} value={g}>{g}</option>)}
              </select>
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-1.5">Status</label>
              <select 
                name="status" 
                value={formData.status} 
                onChange={handleChange} 
                className="w-full border border-slate-200 dark:border-slate-700 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none bg-white/90 dark:bg-slate-950 text-slate-900 dark:text-white cursor-pointer"
              >
                {STATUSES.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300 mb-2">Rating</label>
            <div className="p-2 bg-slate-50 dark:bg-slate-800 inline-block rounded-xl border border-slate-100 dark:border-slate-700">
              <StarRating rating={formData.rating} onRatingChange={handleRatingChange} />
            </div>
          </div>
          
          <div className="mt-8 flex justify-end space-x-3 pt-4 border-t border-slate-100 dark:border-slate-800">
            <button 
              type="button" 
              onClick={onClose}
              className="bg-slate-200 dark:bg-slate-800 px-5 py-2.5 rounded-lg text-slate-800 dark:text-slate-200 font-medium hover:bg-slate-300 dark:hover:bg-slate-700 transition"
            >
              Cancel
            </button>
            <button 
              type="submit"
              className="bg-blue-600 text-white px-6 py-2.5 rounded-lg hover:bg-blue-700 font-medium transition shadow-md"
            >
              {book ? 'Save Changes' : 'Add Book'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default BookModal;
