import { useMedia } from './useMedia';
import type { Series, SeriesFormData, SeriesUpdateData } from '../interfaces/IMedia';

const SERIES_KEY = 'framerate_series';

export function useSeries() {
  const {
    items: series,
    isLoading,
    addItem,
    updateItem,
    deleteItem,
    getItem,
    getAverageRating,
    getTopRated,
    markAsWatched,
  } = useMedia<Series>(SERIES_KEY);

  const addSeries = (seriesData: Omit<SeriesFormData, 'type'>) => {
    return addItem({ ...seriesData, type: 'series' } as Omit<Series, 'id' | 'createdAt' | 'updatedAt'>);
  };

  const updateSeries = (id: string, updates: SeriesUpdateData) => {
    updateItem(id, updates);
  };

  const deleteSeries = (id: string) => {
    deleteItem(id);
  };

  const getSeries = (id: string) => {
    return getItem(id);
  };

  const markSeriesAsWatched = (id: string) => {
    markAsWatched(id);
  };

  return {
    series,
    isLoading,
    addSeries,
    updateSeries,
    deleteSeries,
    getSeries,
    getAverageRating,
    getTopRated,
    markSeriesAsWatched,
  };
}

