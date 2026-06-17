export default function VideoCard({ video }) {
  return (
    <div className="flex flex-col gap-2 cursor-pointer group">
      {/* Thumbnail Container */}
      <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-zinc-100 dark:bg-zinc-800">
        <img 
          src={video.thumbnail} 
          alt={video.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
        />
        <span className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-1.5 py-0.5 rounded font-medium tracking-wide">
          {video.duration}
        </span>
      </div>
      
      {/* Meta Text Blocks */}
      <div className="flex gap-3 px-1">
        {/* Profile Letter Circle */}
        <div className="w-9 h-9 rounded-full bg-zinc-200 dark:bg-zinc-700 text-zinc-800 dark:text-zinc-200 flex items-center justify-center font-bold shrink-0 text-sm">
          {video.channel[0]}
        </div>
        
        {/* Description & Counts */}
        <div className="flex flex-col min-w-0">
          <h4 className="text-sm font-semibold line-clamp-2 text-zinc-900 dark:text-zinc-50 leading-tight group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {video.title}
          </h4>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 hover:text-zinc-900 dark:hover:text-zinc-200">
            {video.channel}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            {video.views} views • {video.uploadedAt}
          </p>
        </div>
      </div>
    </div>
  );
}
