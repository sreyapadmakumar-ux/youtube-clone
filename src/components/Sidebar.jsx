import { Home, Compass, PlaySquare, Clock, ThumbsUp } from 'lucide-react';

export default function Sidebar({ currentCategory, setCurrentCategory }) {
  const links = [
    { icon: <Home size={20} />, label: 'Home' },
    { icon: <Compass size={20} />, label: 'Explore' },
    { icon: <PlaySquare size={20} />, label: 'Subscriptions' },
    { icon: <Clock size={20} />, label: 'Watch Later' },
    { icon: <ThumbsUp size={20} />, label: 'Liked' },
  ];

  return (
    <aside className="w-64 p-3 hidden md:flex flex-col gap-1 h-[calc(100vh-3.5rem)] sticky top-14 overflow-y-auto bg-white dark:bg-zinc-900 border-r border-zinc-100 dark:border-zinc-800 transition-colors">
      {links.map((item) => {
        const isActive = currentCategory === item.label;
        return (
          <button 
            key={item.label} 
            onClick={() => setCurrentCategory(item.label)}
            className={`flex items-center gap-5 w-full p-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
              isActive 
                ? 'bg-zinc-100 dark:bg-zinc-800 text-zinc-900 dark:text-white font-semibold' 
                : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800/50'
            }`}
            type="button"
          >
            <div className={isActive ? 'text-red-600 dark:text-red-500' : ''}>
              {item.icon}
            </div>
            <span>{item.label}</span>
          </button>
        );
      })}
    </aside>
  );
}