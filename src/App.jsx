import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import VideoCard from './components/VideoCard';

export default function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [currentCategory, setCurrentCategory] = useState('Home');
  const [searchQuery, setSearchQuery] = useState('');

  // Monitors dark mode state shifts
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  // Robust distributed mock data array providing target results for ALL links
  const mockVideos = [
    {
      id: '1',
      title: 'Building a Portfolio Grade YouTube Clone with React & Tailwind CSS',
      thumbnail: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=500&q=80',
      channel: 'DevCrafter',
      views: '124K',
      duration: '14:22',
      uploadedAt: '2 days ago',
      category: 'Home'
    },
    {
      id: '2',
      title: 'Why Everyone is Switching to Vite in 2026',
      thumbnail: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=500&q=80',
      channel: 'FrontendForge',
      views: '45K',
      duration: '08:45',
      uploadedAt: '1 week ago',
      category: 'Explore'
    },
    {
      id: '3',
      title: 'Learn Tailwind CSS Grid Layouts in 5 Minutes flat!',
      thumbnail: 'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?w=500&q=80',
      channel: 'DesignCode',
      views: '310K',
      duration: '05:10',
      uploadedAt: '3 days ago',
      category: 'Home'
    },
    {
      id: '4',
      title: 'React Creator Spaces & Subscriptions System Explained',
      thumbnail: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=500&q=80',
      channel: 'CodeCafé',
      views: '89K',
      duration: '19:05',
      uploadedAt: '5 days ago',
      category: 'Subscriptions'
    },
    {
      id: '5',
      title: 'JavaScript Coding Music - 3 Hour Watch Later Deep Focus Mix',
      thumbnail: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=500&q=80',
      channel: 'LoFi Beats',
      views: '1.2M',
      duration: '3:00:00',
      uploadedAt: '1 month ago',
      category: 'Watch Later'
    },
    {
      id: '6',
      title: 'Top 10 Liked React UI Frameworks in Production',
      thumbnail: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=500&q=80',
      channel: 'StackOverflowed',
      views: '67K',
      duration: '11:15',
      uploadedAt: '6 days ago',
      category: 'Liked'
    }
  ];

  // 🧠 THE CORE ENGINE: Filter based on BOTH current active category AND text search entry
  const filteredVideos = mockVideos.filter((video) => {
    const matchesCategory = currentCategory === 'Home' || video.category === currentCategory;
    const matchesSearch = video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          video.channel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-white dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 transition-colors duration-200">
      {/* Pass Search controls directly to Navbar */}
      <Navbar darkMode={darkMode} setDarkMode={setDarkMode} setSearchQuery={setSearchQuery} />
      
      <div className="flex">
        {/* Pass active hooks to Sidebar */}
        <Sidebar currentCategory={currentCategory} setCurrentCategory={setCurrentCategory} />
        
        {/* Main Display Area */}
        <main className="flex-1 p-6 overflow-y-auto h-[calc(100vh-3.5rem)]">
          {filteredVideos.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8">
              {filteredVideos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 text-zinc-500 dark:text-zinc-400">
              <span className="text-4xl">🔍</span>
              <p className="text-lg font-medium mt-4">No matching results found</p>
              <p className="text-sm text-zinc-400 mt-1">Try refining your search query or change tabs!</p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}