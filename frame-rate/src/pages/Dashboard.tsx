import { useState } from 'react';
import { Plus, Search, Film as FilmIcon, Tv, Star, TrendingUp, BookmarkPlus } from 'lucide-react';
import MainLayout from '../layouts/MainLayout';
import { MediaCard } from '../components/MediaCard';
import { MediaModal } from '../components/MediaModal';
import { DeleteModal } from '../components/DeleteModal';
import { useFilms } from '../hooks/useFilms';
import { useSeries } from '../hooks/useSeries';
import { GENRES, STREAMING_SERVICES, type Media, type FilmFormData, type SeriesFormData, isFilm } from '../interfaces/IMedia';
import { Button } from '../components/Button';
import { Input } from '../components/Input';
import { Select } from '../components/Select';

type TabType = 'films' | 'series' | 'watchlist';

export default function Dashboard() {
  const { films, isLoading: filmsLoading, addFilm, updateFilm, deleteFilm, markFilmAsWatched } = useFilms();
  const { series, isLoading: seriesLoading, addSeries, updateSeries, deleteSeries, markSeriesAsWatched } = useSeries();
  
  const [activeTab, setActiveTab] = useState<TabType>('films');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [editingMedia, setEditingMedia] = useState<Media | null>(null);
  const [deletingMedia, setDeletingMedia] = useState<Media | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [filterStreaming, setFilterStreaming] = useState('');
  const [sortBy, setSortBy] = useState<'recent' | 'rating' | 'title'>('recent');

  const isLoading = filmsLoading || seriesLoading;
  
  // Filter watched/unwatched media
  const watchedFilms = films.filter(f => f.watched);
  const watchedSeries = series.filter(s => s.watched);
  const unwatchedMedia = [...films, ...series].filter(m => !m.watched);
  
  const currentItems: Media[] = activeTab === 'films' ? watchedFilms : 
                                 activeTab === 'series' ? watchedSeries : 
                                 unwatchedMedia;

  const filteredItems = currentItems
    .filter(item => {
      const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (isFilm(item) ? item.director : item.creator).toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = !filterGenre || item.genre === filterGenre;
      const matchesStreaming = !filterStreaming || item.streamingService === filterStreaming;
      return matchesSearch && matchesGenre && matchesStreaming;
    })
    .sort((a, b) => {
      if (sortBy === 'rating') return b.userRating - a.userRating;
      if (sortBy === 'title') return a.title.localeCompare(b.title);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleSubmitFilm = (formData: Omit<FilmFormData, 'type'>) => {
    if (editingMedia && isFilm(editingMedia)) {
      updateFilm(editingMedia.id, formData);
    } else {
      addFilm(formData);
    }
    setEditingMedia(null);
  };

  const handleSubmitSeries = (formData: Omit<SeriesFormData, 'type'>) => {
    if (editingMedia && !isFilm(editingMedia)) {
      updateSeries(editingMedia.id, formData);
    } else {
      addSeries(formData);
    }
    setEditingMedia(null);
  };

  const handleEdit = (media: Media) => {
    setEditingMedia(media);
    setIsModalOpen(true);
  };

  const handleDeleteClick = (media: Media) => {
    setDeletingMedia(media);
    setIsDeleteModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (deletingMedia) {
      if (isFilm(deletingMedia)) {
        deleteFilm(deletingMedia.id);
      } else {
        deleteSeries(deletingMedia.id);
      }
      setDeletingMedia(null);
    }
  };

  const handleMarkAsWatched = (media: Media) => {
    if (isFilm(media)) {
      markFilmAsWatched(media.id);
    } else {
      markSeriesAsWatched(media.id);
    }
  };

  const totalWatched = watchedFilms.length + watchedSeries.length;
  const totalWatchlist = unwatchedMedia.length;
  const topRatedFilms = watchedFilms.filter(f => f.userRating >= 8).length;
  const topRatedSeries = watchedSeries.filter(s => s.userRating >= 8).length;
  
  // Calculate average rating only for watched items with ratings
  const watchedWithRatings = [...watchedFilms, ...watchedSeries].filter(m => m.userRating > 0);
  const avgRating = watchedWithRatings.length > 0
    ? Math.round((watchedWithRatings.reduce((sum, m) => sum + m.userRating, 0) / watchedWithRatings.length) * 10) / 10
    : 0;

  if (isLoading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-8 w-8 border-2 border-indigo-500 border-t-transparent"></div>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-8">
        {/* Hero Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <FilmIcon className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{totalWatched}</p>
                <p className="text-sm text-zinc-500">Watched</p>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-sky-500/10 rounded-lg">
                <BookmarkPlus className="w-5 h-5 text-sky-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{totalWatchlist}</p>
                <p className="text-sm text-zinc-500">Watchlist</p>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-500/10 rounded-lg">
                <Star className="w-5 h-5 text-indigo-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{avgRating || '—'}</p>
                <p className="text-sm text-zinc-500">Avg Rating</p>
              </div>
            </div>
          </div>
          
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-sky-500/10 rounded-lg">
                <TrendingUp className="w-5 h-5 text-sky-500" />
              </div>
              <div>
                <p className="text-2xl font-bold text-zinc-100">{topRatedFilms + topRatedSeries}</p>
                <p className="text-sm text-zinc-500">Top Rated (8+)</p>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('films')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'films'
                ? 'bg-indigo-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <FilmIcon className="w-4 h-4" />
            Films ({watchedFilms.length})
          </button>
          <button
            onClick={() => setActiveTab('series')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'series'
                ? 'bg-sky-500 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <Tv className="w-4 h-4" />
            Series ({watchedSeries.length})
          </button>
          <button
            onClick={() => setActiveTab('watchlist')}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-colors ${
              activeTab === 'watchlist'
                ? 'bg-emerald-600 text-white'
                : 'bg-zinc-800 text-zinc-400 hover:text-zinc-200'
            }`}
          >
            <BookmarkPlus className="w-4 h-4" />
            Watchlist ({totalWatchlist})
          </button>
        </div>

        {/* Header & Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-zinc-100">
              {activeTab === 'watchlist' ? 'My Watchlist' : `My ${activeTab === 'films' ? 'Films' : 'Series'}`}
            </h1>
            <p className="text-zinc-500 mt-1">
              {activeTab === 'watchlist' 
                ? 'Media you plan to watch' 
                : `Rate and review your watched ${activeTab === 'films' ? 'films' : 'series'}`}
            </p>
          </div>
          <Button onClick={() => { setEditingMedia(null); setIsModalOpen(true); }}>
            <Plus className="w-4 h-4" />
            {activeTab === 'watchlist' ? 'Add to Watchlist' : `Add ${activeTab === 'films' ? 'Film' : 'Series'}`}
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col lg:flex-row gap-3">
          <div className="relative flex-1 min-w-0">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input
              type="text"
              placeholder={
                activeTab === 'watchlist' 
                  ? 'Search watchlist...' 
                  : `Search ${activeTab} or ${activeTab === 'films' ? 'directors' : 'creators'}...`
              }
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex flex-col sm:flex-row gap-3 lg:flex-shrink-0">
            <Select
              value={filterGenre}
              onChange={(e) => setFilterGenre(e.target.value)}
              aria-label="Filter by genre"
              className="w-full sm:w-40"
            >
              <option value="">All Genres</option>
              {GENRES.map(g => (
                <option key={g} value={g}>{g}</option>
              ))}
            </Select>
            <Select
              value={filterStreaming}
              onChange={(e) => setFilterStreaming(e.target.value)}
              aria-label="Filter by streaming service"
              className="w-full sm:w-48"
            >
              <option value="">All Services</option>
              {STREAMING_SERVICES.map(s => (
                <option key={s} value={s}>{s}</option>
              ))}
            </Select>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'recent' | 'rating' | 'title')}
              aria-label="Sort by"
              className="w-full sm:w-40"
            >
              <option value="recent">Most Recent</option>
              <option value="rating">Highest Rated</option>
              <option value="title">Title A-Z</option>
            </Select>
          </div>
        </div>

        {/* Media Grid */}
        {filteredItems.length === 0 ? (
          <div className="bg-zinc-900 rounded-xl border border-zinc-800 p-12 text-center">
            <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-zinc-800 mb-4">
              {activeTab === 'watchlist' ? (
                <BookmarkPlus className="w-8 h-8 text-zinc-600" />
              ) : activeTab === 'films' ? (
                <FilmIcon className="w-8 h-8 text-zinc-600" />
              ) : (
                <Tv className="w-8 h-8 text-zinc-600" />
              )}
            </div>
            <h3 className="text-lg font-medium text-zinc-200 mb-2">
              {activeTab === 'watchlist' ? 'No watchlist items' : `No ${activeTab}`} found
            </h3>
            <p className="text-zinc-500 mb-6">
              {searchTerm || filterGenre
                ? 'Try adjusting your search or filter'
                : activeTab === 'watchlist'
                ? 'Add films and series you plan to watch'
                : `Start building your ${activeTab === 'films' ? 'film' : 'series'} collection`}
            </p>
            {!searchTerm && !filterGenre && (
              <Button onClick={() => setIsModalOpen(true)}>
                <Plus className="w-4 h-4" />
                {activeTab === 'watchlist' 
                  ? 'Add to Watchlist' 
                  : `Add Your First ${activeTab === 'films' ? 'Film' : 'Series'}`}
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredItems.map((item) => (
              <MediaCard
                key={item.id}
                media={item}
                onEdit={handleEdit}
                onDelete={handleDeleteClick}
                onMarkAsWatched={!item.watched ? handleMarkAsWatched : undefined}
              />
            ))}
          </div>
        )}
      </div>

      <MediaModal
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingMedia(null);
        }}
        onSubmitFilm={handleSubmitFilm}
        onSubmitSeries={handleSubmitSeries}
        editingMedia={editingMedia}
        defaultType={activeTab === 'watchlist' ? 'film' : activeTab === 'films' ? 'film' : 'series'}
        isWatchlist={activeTab === 'watchlist'}
      />

      <DeleteModal
        isOpen={isDeleteModalOpen}
        onClose={() => {
          setIsDeleteModalOpen(false);
          setDeletingMedia(null);
        }}
        onConfirm={handleDeleteConfirm}
        title={deletingMedia?.title || ''}
        type={deletingMedia?.type}
      />
    </MainLayout>
  );
}
