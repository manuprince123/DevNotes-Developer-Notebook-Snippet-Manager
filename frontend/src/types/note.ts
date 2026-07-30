// ─── Enums ───────────────────────────────────────────────────────────────────

export type Language =
  | 'Java'
  | 'Python'
  | 'JavaScript'
  | 'TypeScript'
  | 'C++'
  | 'SQL'
  | 'HTML'
  | 'CSS';

export type Category =
  | 'Algorithm'
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'Interview'
  | 'DSA'
  | 'AI'
  | 'Miscellaneous';

export type SortBy = 'createdAt' | 'updatedAt' | 'title' | 'language';
export type SortDirection = 'asc' | 'desc';

// ─── Note Model ───────────────────────────────────────────────────────────────

export interface Note {
  id: string;
  title: string;
  description: string;
  language: Language;
  category: Category;
  code: string;
  favorite: boolean;
  pinned: boolean;
  tags: string[];
  createdAt: string;
  updatedAt: string;
}

// ─── Request / Form Types ─────────────────────────────────────────────────────

export interface NoteRequest {
  title: string;
  description: string;
  language: Language;
  category: Category;
  code: string;
  favorite?: boolean;
  pinned?: boolean;
  tags?: string[];
}

// ─── Dashboard ────────────────────────────────────────────────────────────────

export interface DashboardStats {
  totalNotes: number;
  favorites: number;
  pinned: number;
  java: number;
  javascript: number;
  typescript: number;
  python: number;
  cpp: number;
  sql: number;
  html: number;
  css: number;
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PageResponse<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
  first: boolean;
  last: boolean;
}

// ─── Filter State ─────────────────────────────────────────────────────────────

export interface NoteFilters {
  keyword?: string;
  language?: Language | '';
  category?: Category | '';
  sortBy?: SortBy;
  direction?: SortDirection;
  page?: number;
  size?: number;
}

// ─── Toast ────────────────────────────────────────────────────────────────────

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface Toast {
  id: string;
  message: string;
  type: ToastType;
}

// ─── Constants ────────────────────────────────────────────────────────────────

export const LANGUAGES: Language[] = [
  'Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'SQL', 'HTML', 'CSS',
];

export const CATEGORIES: Category[] = [
  'Algorithm', 'Frontend', 'Backend', 'Database', 'Interview', 'DSA', 'AI', 'Miscellaneous',
];

export const LANGUAGE_COLORS: Record<Language, string> = {
  Java:       'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Python:     'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  JavaScript: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  TypeScript: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300',
  'C++':      'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  SQL:        'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  HTML:       'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  CSS:        'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
};

export const CATEGORY_COLORS: Record<Category, string> = {
  Algorithm:     'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400',
  Frontend:      'bg-pink-100 text-pink-700 dark:bg-pink-900/30 dark:text-pink-400',
  Backend:       'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Database:      'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
  Interview:     'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  DSA:           'bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400',
  AI:            'bg-cyan-100 text-cyan-700 dark:bg-cyan-900/30 dark:text-cyan-400',
  Miscellaneous: 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-400',
};
