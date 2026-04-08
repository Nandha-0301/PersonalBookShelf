import React from 'react';
import { motion } from 'framer-motion';

export const ShinyButton = ({ children, onClick, className = '', type = "button" }) => {
  return (
    <motion.button
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      type={type}
      className={`relative inline-flex h-11 overflow-hidden rounded-xl p-[1px] focus:outline-none shadow-lg hover:shadow-xl transition-shadow ${className}`}
    >
      <span className="absolute inset-[-1000%] animate-spin-slow bg-[conic-gradient(from_90deg_at_50%_50%,#E2CBFF_0%,#393BB2_50%,#E2CBFF_100%)] opacity-70 dark:opacity-100" />
      <span className="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-xl bg-blue-600/90 dark:bg-slate-900/90 px-6 py-2 pb-[10px] sm:pb-2 text-sm font-semibold text-white backdrop-blur-3xl gap-2 z-10 transition-colors hover:bg-blue-600 dark:hover:bg-slate-800">
        {children}
      </span>
    </motion.button>
  );
};
