// Genre constants and types
export const GENRES = [
  'Action',
  'Comedy',
  'Drama',
  'Horror',
  'Sci-Fi',
  'Romance',
  'Thriller',
  'Documentary',
  'Animation',
  'Other',
] as const;

export type Genre = (typeof GENRES)[number];

export const GENRE_COLORS: Record<Genre, string> = {
  Action: 'bg-red-500/10 text-red-400 border-red-500/20',
  Comedy: 'bg-yellow-500/10 text-yellow-400 border-yellow-500/20',
  Drama: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  Horror: 'bg-purple-500/10 text-purple-400 border-purple-500/20',
  'Sci-Fi': 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  Romance: 'bg-pink-500/10 text-pink-400 border-pink-500/20',
  Thriller: 'bg-orange-500/10 text-orange-400 border-orange-500/20',
  Documentary: 'bg-green-500/10 text-green-400 border-green-500/20',
  Animation: 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20',
  Other: 'bg-zinc-500/10 text-zinc-400 border-zinc-500/20',
};

// Streaming service constants and types
export const STREAMING_SERVICES = [
  'Netflix',
  'HBO Max',
  'Disney+',
  'Amazon Prime',
  'Apple TV+',
  'YouTube',
  'Cinema',
  'Other',
] as const;

export type StreamingService = (typeof STREAMING_SERVICES)[number];

// Base interface for all media types
export interface MediaBase {
  id: string;
  title: string;
  year: number;
  genre: Genre;
  poster: string;
  synopsis: string;
  userRating: number;
  userReview: string;
  watched: boolean;
  streamingService?: string;
  createdAt: string;
  updatedAt: string;
}

// Film specific interface
export interface Film extends MediaBase {
  type: 'film';
  director: string;
}

// Series specific interface
export interface Series extends MediaBase {
  type: 'series';
  creator: string;
  seasons: number;
  status: 'ongoing' | 'ended' | 'cancelled';
}

// Union type for any media
export type Media = Film | Series;

// Form data types (without auto-generated fields)
export type FilmFormData = Omit<Film, 'id' | 'createdAt' | 'updatedAt'>;
export type SeriesFormData = Omit<Series, 'id' | 'createdAt' | 'updatedAt'>;
export type MediaFormData = FilmFormData | SeriesFormData;

// Update data types
export type FilmUpdateData = Partial<Omit<Film, 'id' | 'createdAt' | 'type'>>;
export type SeriesUpdateData = Partial<Omit<Series, 'id' | 'createdAt' | 'type'>>;

// Type guards
export function isFilm(media: Media): media is Film {
  return media.type === 'film';
}

export function isSeries(media: Media): media is Series {
  return media.type === 'series';
}

