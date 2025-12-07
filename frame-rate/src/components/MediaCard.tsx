import { Pencil, Trash2, Star, Film, Tv, Check } from 'lucide-react';
import { GENRE_COLORS, isFilm, isSeries, type Media } from '../interfaces/IMedia';
import { cn } from '../utils/cn';
import { MediaPlaceholder } from './MediaPlaceholder';

interface MediaCardProps {
  media: Media;
  onEdit: (media: Media) => void;
  onDelete: (media: Media) => void;
  onMarkAsWatched?: (media: Media) => void;
}

export function MediaCard({ media, onEdit, onDelete, onMarkAsWatched }: MediaCardProps) {
  return (
    <div className="group bg-zinc-900 rounded-lg border border-zinc-800 overflow-hidden hover:border-zinc-700 transition-all duration-200">
      {/* Poster */}
      <div className="aspect-[2/3] bg-zinc-800 relative overflow-hidden">
        {media.poster && media.poster.trim() !== '' ? (
          <img
            src={media.poster}
            alt={media.title}
            className="w-full h-full object-cover"
          />
        ) : (
          <MediaPlaceholder type={media.type} />
        )}
        
        {/* Type Badge */}
        <div className="absolute top-2 left-2 bg-black/80 backdrop-blur-sm rounded-md px-2 py-1">
          {isFilm(media) ? (
            <Film className="w-3.5 h-3.5 text-indigo-400" />
          ) : (
            <Tv className="w-3.5 h-3.5 text-sky-400" />
          )}
        </div>

        {/* Rating Badge */}
        {media.userRating > 0 && (
          <div className="absolute top-2 right-2 bg-black/80 backdrop-blur-sm rounded-md px-2 py-1 flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-indigo-400 text-indigo-400" />
            <span className="text-sm font-semibold text-white">{media.userRating}</span>
          </div>
        )}

        {/* Action Buttons */}
        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 pointer-events-none group-hover:pointer-events-auto transition-opacity flex items-center justify-center gap-2">
          {onMarkAsWatched ? (
            // Watchlist item - show Mark as Watched button
            <button
              onClick={(e) => {
                e.stopPropagation();
                onMarkAsWatched(media);
              }}
              className="px-4 py-2 bg-emerald-600 rounded-lg hover:bg-emerald-500 transition-colors pointer-events-auto flex items-center gap-2"
              title="Mark as Watched"
            >
              <Check className="w-4 h-4 text-white" />
              <span className="text-sm font-medium text-white">Mark as Watched</span>
            </button>
          ) : (
            // Watched item - show Edit/Delete buttons
            <>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit(media);
                }}
                className="p-2 bg-zinc-800 rounded-full hover:bg-zinc-700 transition-colors pointer-events-auto"
                title="Edit"
              >
                <Pencil className="w-4 h-4 text-zinc-300" />
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(media);
                }}
                className="p-2 bg-zinc-800 rounded-full hover:bg-red-600 transition-colors pointer-events-auto"
                title="Delete"
              >
                <Trash2 className="w-4 h-4 text-zinc-300" />
              </button>
            </>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-zinc-100 line-clamp-1">{media.title}</h3>
          <span className="text-sm text-zinc-500 shrink-0">{media.year}</span>
        </div>
        
        {/* Type-specific info */}
        {isFilm(media) && (
          <p className="text-sm text-zinc-500 mb-3">{media.director}</p>
        )}
        {isSeries(media) && (
          <p className="text-sm text-zinc-500 mb-3">
            {media.creator} · {media.seasons} {media.seasons === 1 ? 'season' : 'seasons'}
          </p>
        )}
        
        <div className="flex items-center gap-2 flex-wrap">
          <span className={cn(
            'text-xs px-2 py-1 rounded-full border',
            GENRE_COLORS[media.genre] || GENRE_COLORS.Other
          )}>
            {media.genre}
          </span>
          {isSeries(media) && (
            <span className={cn(
              'text-xs px-2 py-1 rounded-full border',
              media.status === 'ongoing' ? 'bg-green-500/10 text-green-400 border-green-500/20' :
              media.status === 'ended' ? 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20' :
              'bg-red-500/10 text-red-400 border-red-500/20'
            )}>
              {media.status}
            </span>
          )}
        </div>

        {media.streamingService && (
          <div className="mt-2 flex items-center gap-1.5 text-xs text-zinc-500">
            <Tv className="w-3 h-3" />
            <span>{media.streamingService}</span>
          </div>
        )}

        {media.userReview && (
          <p className="mt-3 text-sm text-zinc-400 line-clamp-2 italic">"{media.userReview}"</p>
        )}
      </div>
    </div>
  );
}

