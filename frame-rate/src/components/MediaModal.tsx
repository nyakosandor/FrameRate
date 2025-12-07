import { useState, useEffect } from 'react';
import { X } from 'lucide-react';
import { GENRES, STREAMING_SERVICES, type Media, type Film, type Series, type FilmFormData, type SeriesFormData, isFilm } from '../interfaces/IMedia';
import { Button } from './Button';
import { Input } from './Input';
import { Select } from './Select';
import { Textarea } from './Textarea';
import { StarRating } from './StarRating';

type MediaType = 'film' | 'series';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmitFilm: (data: Omit<FilmFormData, 'type'>) => void;
  onSubmitSeries: (data: Omit<SeriesFormData, 'type'>) => void;
  editingMedia?: Media | null;
  defaultType?: MediaType;
  isWatchlist?: boolean;
}

const currentYear = new Date().getFullYear();
const years = Array.from({ length: 100 }, (_, i) => currentYear - i);

export function MediaModal({ 
  isOpen, 
  onClose, 
  onSubmitFilm, 
  onSubmitSeries, 
  editingMedia,
  defaultType = 'film',
  isWatchlist = false
}: MediaModalProps) {
  const [mediaType, setMediaType] = useState<MediaType>(defaultType);
  const [title, setTitle] = useState('');
  const [year, setYear] = useState(currentYear);
  const [genre, setGenre] = useState('');
  const [poster, setPoster] = useState('');
  const [synopsis, setSynopsis] = useState('');
  const [userRating, setUserRating] = useState(7);
  const [userReview, setUserReview] = useState('');
  const [streamingService, setStreamingService] = useState('');
  
  // Film specific
  const [director, setDirector] = useState('');
  
  // Series specific
  const [creator, setCreator] = useState('');
  const [seasons, setSeasons] = useState(1);
  const [status, setStatus] = useState<'ongoing' | 'ended' | 'cancelled'>('ongoing');

  useEffect(() => {
    if (editingMedia) {
      setMediaType(editingMedia.type);
      setTitle(editingMedia.title);
      setYear(editingMedia.year);
      setGenre(editingMedia.genre);
      setPoster(editingMedia.poster);
      setSynopsis(editingMedia.synopsis);
      setUserRating(editingMedia.userRating);
      setUserReview(editingMedia.userReview);
      setStreamingService(editingMedia.streamingService || '');
      
      if (isFilm(editingMedia)) {
        setDirector(editingMedia.director);
      } else {
        setCreator(editingMedia.creator);
        setSeasons(editingMedia.seasons);
        setStatus(editingMedia.status);
      }
    } else {
      setMediaType(defaultType);
      setTitle('');
      setYear(currentYear);
      setGenre('');
      setPoster('');
      setSynopsis('');
      setUserRating(isWatchlist ? 0 : 7);
      setUserReview('');
      setStreamingService('');
      setDirector('');
      setCreator('');
      setSeasons(1);
      setStatus('ongoing');
    }
  }, [editingMedia, isOpen, defaultType, isWatchlist]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const baseData = {
      title,
      year,
      genre: genre as Film['genre'],
      poster,
      synopsis,
      userRating: isWatchlist ? 0 : userRating,
      userReview: isWatchlist ? '' : userReview,
      watched: isWatchlist ? false : (editingMedia?.watched ?? true),
      streamingService: streamingService || undefined,
    };

    if (mediaType === 'film') {
      onSubmitFilm({ ...baseData, director });
    } else {
      onSubmitSeries({ ...baseData, creator, seasons, status });
    }
    onClose();
  };

  if (!isOpen) return null;

  const isEditing = !!editingMedia;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="fixed inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      
      <div className="flex min-h-full items-center justify-center p-4">
        <div className="relative bg-zinc-900 rounded-xl border border-zinc-800 w-full max-w-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-zinc-100">
              {isEditing ? `Edit ${mediaType === 'film' ? 'Film' : 'Series'}` : 'Add New'}
            </h2>
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="p-1 text-zinc-500 hover:text-zinc-300 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Type Selector (only when adding new) */}
          {!isEditing && (
            <div className="flex gap-2 mb-6">
              <button
                type="button"
                onClick={() => setMediaType('film')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  mediaType === 'film'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Film
              </button>
              <button
                type="button"
                onClick={() => setMediaType('series')}
                className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                  mediaType === 'series'
                    ? 'bg-purple-500 text-white'
                    : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Series
              </button>
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Title
                </label>
                <Input
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder={mediaType === 'film' ? 'Film title' : 'Series title'}
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Year
                </label>
                <Select
                  value={year}
                  onChange={(e) => setYear(Number(e.target.value))}
                  required
                >
                  {years.map(y => (
                    <option key={y} value={y}>{y}</option>
                  ))}
                </Select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Genre
                </label>
                <Select
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  required
                >
                  <option value="">Select genre</option>
                  {GENRES.map(g => (
                    <option key={g} value={g}>{g}</option>
                  ))}
                </Select>
              </div>

              {/* Film specific field */}
              {mediaType === 'film' && (
                <div className="sm:col-span-2">
                  <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                    Director
                  </label>
                  <Input
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                    placeholder="Director name"
                    required
                  />
                </div>
              )}

              {/* Series specific fields */}
              {mediaType === 'series' && (
                <>
                  <div className="sm:col-span-2">
                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                      Creator
                    </label>
                    <Input
                      value={creator}
                      onChange={(e) => setCreator(e.target.value)}
                      placeholder="Creator name"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                      Seasons
                    </label>
                    <Input
                      type="number"
                      min={1}
                      value={seasons}
                      onChange={(e) => setSeasons(Number(e.target.value))}
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                      Status
                    </label>
                    <Select
                      value={status}
                      onChange={(e) => setStatus(e.target.value as typeof status)}
                      required
                    >
                      <option value="ongoing">Ongoing</option>
                      <option value="ended">Ended</option>
                      <option value="cancelled">Cancelled</option>
                    </Select>
                  </div>
                </>
              )}

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Poster URL <span className="text-zinc-600">(optional)</span>
                </label>
                <Input
                  value={poster}
                  onChange={(e) => setPoster(e.target.value)}
                  placeholder="https://..."
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Streaming Service <span className="text-zinc-600">(optional)</span>
                </label>
                <Select
                  value={streamingService}
                  onChange={(e) => setStreamingService(e.target.value)}
                >
                  <option value="">Not specified</option>
                  {STREAMING_SERVICES.map(service => (
                    <option key={service} value={service}>{service}</option>
                  ))}
                </Select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Synopsis <span className="text-zinc-600">(optional)</span>
                </label>
                <Textarea
                  value={synopsis}
                  onChange={(e) => setSynopsis(e.target.value)}
                  placeholder="Brief description..."
                  rows={2}
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-2">
                  Your Rating
                </label>
                <div className="flex items-center gap-3">
                  <StarRating rating={userRating} onRatingChange={setUserRating} />
                  <span className="text-lg font-semibold text-indigo-400">{userRating}/10</span>
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-sm font-medium text-zinc-400 mb-1.5">
                  Your Review <span className="text-zinc-600">(optional)</span>
                </label>
                <Textarea
                  value={userReview}
                  onChange={(e) => setUserReview(e.target.value)}
                  placeholder="What did you think?"
                  rows={3}
                />
              </div>
            </div>

            <div className="flex gap-3 pt-2">
              <Button type="button" variant="secondary" className="flex-1" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit" className="flex-1">
                {isEditing ? 'Save Changes' : `Add ${mediaType === 'film' ? 'Film' : 'Series'}`}
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

