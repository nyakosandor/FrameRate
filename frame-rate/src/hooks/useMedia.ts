import { useState, useCallback } from 'react';
import type { Media } from '../interfaces/IMedia';

export function useMedia<T extends Media>(storageKey: string) {
  const [items, setItems] = useState<T[]>(() => {
    const stored = localStorage.getItem(storageKey);
    return stored ? JSON.parse(stored) : [];
  });
  const isLoading = false; // Data loads synchronously from localStorage

  const saveToStorage = useCallback((data: T[]) => {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }, [storageKey]);

  const addItem = useCallback((item: Omit<T, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newItem = {
      ...item,
      id: crypto.randomUUID(),
      watched: item.watched ?? false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    } as T;
    
    setItems(currentItems => {
      const newItems = [...currentItems, newItem];
      saveToStorage(newItems);
      return newItems;
    });
    
    return newItem;
  }, [saveToStorage]);

  const updateItem = useCallback((id: string, updates: Partial<Omit<T, 'id' | 'createdAt'>>) => {
    setItems(currentItems => {
      const newItems = currentItems.map(item =>
        item.id === id
          ? { ...item, ...updates, updatedAt: new Date().toISOString() }
          : item
      );
      saveToStorage(newItems);
      return newItems;
    });
  }, [saveToStorage]);

  const deleteItem = useCallback((id: string) => {
    setItems(currentItems => {
      const newItems = currentItems.filter(item => item.id !== id);
      saveToStorage(newItems);
      return newItems;
    });
  }, [saveToStorage]);

  const getItem = useCallback((id: string) => {
    return items.find(item => item.id === id);
  }, [items]);

  const getAverageRating = useCallback(() => {
    if (items.length === 0) return 0;
    const total = items.reduce((sum, item) => sum + item.userRating, 0);
    return Math.round((total / items.length) * 10) / 10;
  }, [items]);

  const getTopRated = useCallback((limit = 5) => {
    return [...items].sort((a, b) => b.userRating - a.userRating).slice(0, limit);
  }, [items]);

  const markAsWatched = useCallback((id: string) => {
    setItems(currentItems => {
      const newItems = currentItems.map(item =>
        item.id === id
          ? { ...item, watched: true, updatedAt: new Date().toISOString() }
          : item
      );
      saveToStorage(newItems);
      return newItems;
    });
  }, [saveToStorage]);

  return {
    items,
    isLoading,
    addItem,
    updateItem,
    deleteItem,
    getItem,
    getAverageRating,
    getTopRated,
    markAsWatched,
  };
}

