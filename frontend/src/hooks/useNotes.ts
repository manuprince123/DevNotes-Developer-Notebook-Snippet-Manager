import { useCallback, useEffect, useState } from 'react';
import noteService from '../services/noteService';
import type { Note, NoteFilters, PageResponse } from '../types/note';
import { useDebounce } from './useDebounce';

interface UseNotesReturn {
  notes: Note[];
  loading: boolean;
  error: string | null;
  totalPages: number;
  totalElements: number;
  filters: NoteFilters;
  setFilters: (filters: Partial<NoteFilters>) => void;
  refresh: () => void;
}

export function useNotes(initialFilters: NoteFilters = {}): UseNotesReturn {
  const [notes, setNotes] = useState<Note[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [totalPages, setTotalPages] = useState(0);
  const [totalElements, setTotalElements] = useState(0);
  const [filters, setFiltersState] = useState<NoteFilters>({
    page: 0,
    size: 10,
    sortBy: 'createdAt',
    direction: 'desc',
    ...initialFilters,
  });

  const debouncedKeyword = useDebounce(filters.keyword, 400);

  const fetchNotes = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      let response: PageResponse<Note>;

      const activeFilters = { ...filters, keyword: debouncedKeyword };

      if (debouncedKeyword) {
        response = await noteService.searchNotes(debouncedKeyword, activeFilters);
      } else if (filters.language) {
        response = await noteService.getNotesByLanguage(filters.language, activeFilters);
      } else if (filters.category) {
        response = await noteService.getNotesByCategory(filters.category, activeFilters);
      } else {
        response = await noteService.getAllNotes(activeFilters);
      }

      setNotes(response.content);
      setTotalPages(response.totalPages);
      setTotalElements(response.totalElements);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  }, [filters, debouncedKeyword]);

  useEffect(() => {
    void fetchNotes();
  }, [fetchNotes]);

  const setFilters = useCallback((newFilters: Partial<NoteFilters>) => {
    setFiltersState((prev) => ({
      ...prev,
      ...newFilters,
      // Reset to page 0 on filter change (except page change itself)
      page: 'page' in newFilters ? (newFilters.page ?? 0) : 0,
    }));
  }, []);

  return {
    notes,
    loading,
    error,
    totalPages,
    totalElements,
    filters,
    setFilters,
    refresh: fetchNotes,
  };
}
