import { Film, Tv } from 'lucide-react';

interface MediaPlaceholderProps {
  type: 'film' | 'series';
}

export function MediaPlaceholder({ type }: MediaPlaceholderProps) {
  const isFilm = type === 'film';
  
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-zinc-800 to-zinc-900">
      {/* FR Logo */}
      <div className="flex items-center gap-0">
        <span className="text-5xl font-black text-indigo-500">
          F
        </span>
        <span className="text-5xl font-black text-sky-500">
          R
        </span>
      </div>
      
      {/* Type indicator icon */}
      {isFilm ? (
        <Film className="w-8 h-8 text-indigo-500" />
      ) : (
        <Tv className="w-8 h-8 text-sky-500" />
      )}
    </div>
  );
}

