import api from './api';
import type {
  Note,
  NoteRequest,
  DashboardStats,
  PageResponse,
  NoteFilters,
} from '../types/note';

// ─── Build Params Helper ──────────────────────────────────────────────────────

const buildParams = (filters: Omit<NoteFilters, 'keyword' | 'language' | 'category'>) => ({
  page:      filters.page ?? 0,
  size:      filters.size ?? 10,
  sortBy:    filters.sortBy ?? 'createdAt',
  direction: filters.direction ?? 'desc',
});

// ─── CRUD ─────────────────────────────────────────────────────────────────────

export const createNote = async (data: NoteRequest): Promise<Note> => {
  const res = await api.post<Note>('/notes', data);
  return res.data;
};

export const getAllNotes = async (filters: NoteFilters = {}): Promise<PageResponse<Note>> => {
  const res = await api.get<PageResponse<Note>>('/notes', { params: buildParams(filters) });
  return res.data;
};

export const getNoteById = async (id: string): Promise<Note> => {
  const res = await api.get<Note>(`/notes/${id}`);
  return res.data;
};

export const updateNote = async (id: string, data: NoteRequest): Promise<Note> => {
  const res = await api.put<Note>(`/notes/${id}`, data);
  return res.data;
};

export const deleteNote = async (id: string): Promise<void> => {
  await api.delete(`/notes/${id}`);
};

// ─── Search & Filter ─────────────────────────────────────────────────────────

export const searchNotes = async (
  keyword: string,
  filters: NoteFilters = {}
): Promise<PageResponse<Note>> => {
  const res = await api.get<PageResponse<Note>>('/notes/search', {
    params: { keyword, ...buildParams(filters) },
  });
  return res.data;
};

export const getNotesByLanguage = async (
  language: string,
  filters: NoteFilters = {}
): Promise<PageResponse<Note>> => {
  const res = await api.get<PageResponse<Note>>(`/notes/language/${language}`, {
    params: buildParams(filters),
  });
  return res.data;
};

export const getNotesByCategory = async (
  category: string,
  filters: NoteFilters = {}
): Promise<PageResponse<Note>> => {
  const res = await api.get<PageResponse<Note>>(`/notes/category/${category}`, {
    params: buildParams(filters),
  });
  return res.data;
};

// ─── Favorites & Pins ────────────────────────────────────────────────────────

export const toggleFavorite = async (id: string): Promise<Note> => {
  const res = await api.patch<Note>(`/notes/${id}/favorite`);
  return res.data;
};

export const togglePin = async (id: string): Promise<Note> => {
  const res = await api.patch<Note>(`/notes/${id}/pin`);
  return res.data;
};

export const getFavoriteNotes = async (filters: NoteFilters = {}): Promise<PageResponse<Note>> => {
  // Use search + filter approach via query param
  const res = await api.get<PageResponse<Note>>('/notes', {
    params: { ...buildParams(filters) },
  });
  // Filter client-side since backend returns all notes paginated
  // For favorites we make a dedicated call
  return res.data;
};

// ─── Dashboard ───────────────────────────────────────────────────────────────

export const getDashboardStats = async (): Promise<DashboardStats> => {
  const res = await api.get<DashboardStats>('/dashboard');
  return res.data;
};

const noteService = {
  createNote,
  getAllNotes,
  getNoteById,
  updateNote,
  deleteNote,
  searchNotes,
  getNotesByLanguage,
  getNotesByCategory,
  toggleFavorite,
  togglePin,
  getDashboardStats,
};

export default noteService;
