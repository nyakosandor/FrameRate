import { useMedia } from './useMedia';
import type { Film, FilmFormData, FilmUpdateData } from '../interfaces/IMedia';

const FILMS_KEY = 'framerate_films';

export function useFilms() {
  const {
    items: films,
    isLoading,
    addItem,
    updateItem,
    deleteItem,
    getItem,
    getAverageRating,
    getTopRated,
    markAsWatched,
  } = useMedia<Film>(FILMS_KEY);

  const addFilm = (film: Omit<FilmFormData, 'type'>) => {
    return addItem({ ...film, type: 'film' } as Omit<Film, 'id' | 'createdAt' | 'updatedAt'>);
  };

  const updateFilm = (id: string, updates: FilmUpdateData) => {
    updateItem(id, updates);
  };

  const deleteFilm = (id: string) => {
    deleteItem(id);
  };

  const getFilm = (id: string) => {
    return getItem(id);
  };

  const markFilmAsWatched = (id: string) => {
    markAsWatched(id);
  };

  return {
    films,
    isLoading,
    addFilm,
    updateFilm,
    deleteFilm,
    getFilm,
    getAverageRating,
    getTopRated,
    markFilmAsWatched,
  };
}
