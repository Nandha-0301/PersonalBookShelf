import React from 'react';

export const BackgroundBeams = () => {
  return (
    <div className="fixed inset-0 z-[-1] min-h-screen w-full bg-slate-50 dark:bg-slate-950 flex items-center justify-center overflow-hidden transition-colors duration-500">
      {/* Background blobs for modern beam-like gradient effect */}
      <div className="absolute top-[-10%] md:top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full bg-blue-400 dark:bg-blue-800/30 opacity-30 blur-[120px] animate-blob mix-blend-multiply dark:mix-blend-lighten" />
      <div className="absolute top-[20%] right-[-10%] w-[60%] h-[60%] rounded-full bg-indigo-400 dark:bg-indigo-800/30 opacity-30 blur-[120px] animate-blob [animation-delay:2s] mix-blend-multiply dark:mix-blend-lighten" />
      <div className="absolute bottom-[-10%] left-[20%] w-[60%] h-[60%] rounded-full bg-purple-400 dark:bg-purple-800/30 opacity-30 blur-[120px] animate-blob [animation-delay:4s] mix-blend-multiply dark:mix-blend-lighten" />
      
      {/* Optional subtle noise texture */}
      <div className="absolute inset-0 bg-[url('https://res.cloudinary.com/dzvyzjdf0/image/upload/v1709405625/noise_dyt0tk.png')] mix-blend-overlay opacity-20 dark:opacity-10 pointer-events-none"></div>
    </div>
  );
};
