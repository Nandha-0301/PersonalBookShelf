import React from 'react';
import { FaEdit, FaTrash } from 'react-icons/fa';
import StarRating from './StarRating';

const BookCard = ({ book, onEdit, onDelete }) => {
  const getStatusClasses = (status) => {
    switch (status) {
      case 'Completed': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/50 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800';
      case 'Reading': return 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300 border-blue-200 dark:border-blue-800';
      default: return 'bg-fuchsia-100 text-fuchsia-800 dark:bg-fuchsia-900/50 dark:text-fuchsia-300 border-fuchsia-200 dark:border-fuchsia-800';
    }
  };

  const getGenreAccent = (genre) => {
    switch (genre) {
      case 'Mystery':
        return 'from-slate-600 to-slate-900';
      case 'Sci-Fi':
        return 'from-indigo-500 to-cyan-500';
      case 'Biography':
        return 'from-amber-500 to-orange-500';
      case 'Self-Help':
        return 'from-emerald-500 to-lime-500';
      case 'Non-Fiction':
        return 'from-blue-500 to-sky-500';
      default:
        return 'from-fuchsia-500 to-pink-500';
    }
  };

  return (
    <div
      className="bg-white/95 dark:bg-slate-900/90 p-4 rounded-2xl shadow-lg hover:shadow-2xl transition flex flex-col h-full border border-white/60 dark:border-slate-800"
    >
      <div className={`h-20 rounded-xl bg-gradient-to-r ${getGenreAccent(book.genre)} text-white p-4 mb-4 relative overflow-hidden`}>
        <div className="absolute -right-6 -top-6 h-16 w-16 rounded-full bg-white/20 blur-2xl" />
        <p className="text-xs uppercase tracking-[0.3em] opacity-80">Genre</p>
        <p className="text-sm font-semibold">{book.genre}</p>
      </div>

      <div className="flex-grow flex flex-col">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white leading-tight line-clamp-2 mb-2">
          {book.title}
        </h3>
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          By <span className="text-slate-700 dark:text-slate-300">{book.author}</span>
        </p>

        <div className="flex flex-wrap items-center gap-2 mb-4">
          <span className={`text-xs px-2.5 py-1 rounded-full font-semibold border ${getStatusClasses(book.status)}`}>
            {book.status}
          </span>
          <span className="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700 text-xs px-2.5 py-1 rounded-full font-medium">
            {book.genre} · {book.rating}/5
          </span>
        </div>

        <div className="mt-auto">
          <StarRating rating={book.rating} readOnly={true} />
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-end gap-2">
        <button 
          onClick={() => onEdit(book)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-blue-600 dark:hover:text-blue-400 transition"
        >
          <FaEdit /> <span>Edit</span>
        </button>
        <button 
          onClick={() => onDelete(book)}
          className="flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-red-50 dark:hover:bg-red-900/40 hover:text-red-500 transition"
        >
          <FaTrash /> <span>Delete</span>
        </button>
      </div>
    </div>
  );
};

export default BookCard;
