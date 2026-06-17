import { useState } from 'react';
import { Search, Menu, Bell, Video, Moon, Sun } from 'lucide-react';

export default function Navbar({ darkMode, setDarkMode, setSearchQuery }) {
  const [input, setInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(input); // Triggers our main feed update algorithm instantly!
  };

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-4 h-14 bg-white dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      
      {/* Logo block */}
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full text-zinc-700 dark:text-zinc-200">
          <Menu size={20} />
        </button>
        <div className="font-bold text-xl text-red-600 dark:text-white cursor-pointer tracking-tighter flex items-center gap-1">
          <span className="text-red-600 text-2xl">▶</span> ViewTube
        </div>
      </div>

      {/* Form Submission Search Area */}
      <form onSubmit={handleSubmit} className="flex flex-1 max-w-[600px] mx-4">
        <div className="flex w-full items-center bg-zinc-50 dark:bg-zinc-800 border border-zinc-300 dark:border-zinc-700 rounded-l-full px-4 py-1.5 focus-within:border-blue-500">
          <input 
            type="text" 
            placeholder="Search videos or creators..." 
            className="w-full bg-transparent focus:outline-none text-sm text-zinc-900 dark:text-zinc-100"
            value={input} 
            onChange={(e) => setInput(e.target.value)}
          />
        </div>
        <button type="submit" className="px-6 py-1.5 bg-zinc-100 dark:bg-zinc-700 border border-l-0 border-zinc-300 dark:border-zinc-700 rounded-r-full hover:bg-zinc-200 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-200">
          <Search size={18} />
        </button>
      </form>

      {/* Utility Actions */}
      <div className="flex items-center gap-1 sm:gap-2 text-zinc-700 dark:text-zinc-200">
        <button 
          onClick={() => setDarkMode(!darkMode)} 
          className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full transition-colors"
          type="button"
        >
          {darkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} />}
        </button>
        <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full hidden sm:block" type="button"><Video size={20} /></button>
        <button className="p-2 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-full hidden sm:block" type="button"><Bell size={20} /></button>
        <div className="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-semibold text-sm ml-2">U</div>
      </div>
    </nav>
  );
}