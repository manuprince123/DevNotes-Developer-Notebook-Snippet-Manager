import { useCallback, useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import NoteCard from '../components/NoteCard';
import SearchBar from '../components/SearchBar';
import LanguageFilter from '../components/LanguageFilter';
import CategoryFilter from '../components/CategoryFilter';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import { useNotes } from '../hooks/useNotes';
import { useToast } from '../context/ToastContext';
import noteService from '../services/noteService';
import type { Note, Language, Category, SortBy, SortDirection } from '../types/note';
import { FiSliders } from 'react-icons/fi';

const Notes: React.FC = () => {
  const [searchParams] = useSearchParams();
  const { success, error: showError } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const initialFilters = {
    keyword:  searchParams.get('keyword') || '',
    language: (searchParams.get('language') as Language) || '',
    category: '' as Category | '',
  };

  const { notes, loading, error, totalPages, totalElements, filters, setFilters, refresh } =
    useNotes(initialFilters);

  // Sync URL keyword on mount
  useEffect(() => {
    if (searchParams.get('keyword')) {
      setFilters({ keyword: searchParams.get('keyword') || '' });
    }
  }, []); // eslint-disable-line

  const handleUpdate = useCallback(
    (_updated: Note) => {
      refresh();
    },
    [refresh]
  );

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await noteService.deleteNote(deleteId);
      success('Note deleted successfully');
      refresh();
    } catch {
      showError('Failed to delete note');
    } finally {
      setDeleting(false);
      setDeleteId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">All Notes</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
            {totalElements} note{totalElements !== 1 ? 's' : ''} total
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-4">
        <div className="flex flex-wrap gap-3 items-center">
          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
            <FiSliders className="w-4 h-4" />
            <span className="text-sm font-medium">Filters</span>
          </div>
          <div className="flex-1 min-w-48">
            <SearchBar
              value={filters.keyword || ''}
              onChange={(value) => setFilters({ keyword: value })}
            />
          </div>
          <LanguageFilter
            value={(filters.language as Language) || ''}
            onChange={(value) => setFilters({ language: value })}
          />
          <CategoryFilter
            value={(filters.category as Category) || ''}
            onChange={(value) => setFilters({ category: value })}
          />
          {/* Sort */}
          <select
            value={`${filters.sortBy || 'createdAt'}-${filters.direction || 'desc'}`}
            onChange={(e) => {
              const [sortBy, direction] = e.target.value.split('-');
              setFilters({ sortBy: sortBy as SortBy, direction: direction as SortDirection });
            }}
            className="px-3 py-2.5 rounded-xl text-sm bg-white dark:bg-dark-surface
                       border border-gray-200 dark:border-dark-border
                       focus:outline-none focus:border-primary-500 text-gray-800 dark:text-gray-200"
          >
            <option value="createdAt-desc">Newest First</option>
            <option value="createdAt-asc">Oldest First</option>
            <option value="title-asc">Title A–Z</option>
            <option value="title-desc">Title Z–A</option>
            <option value="language-asc">Language</option>
          </select>
        </div>
      </div>

      {/* Content */}
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : error ? (
        <EmptyState
          title="Failed to load notes"
          message={error}
          showCreateButton={false}
        />
      ) : notes.length === 0 ? (
        <EmptyState
          title="No notes found"
          message={filters.keyword
            ? `No results for "${filters.keyword}". Try a different search term.`
            : 'Create your first note to get started.'}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {notes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={(id) => setDeleteId(id)}
                onUpdate={handleUpdate}
              />
            ))}
          </div>
          <Pagination
            currentPage={filters.page ?? 0}
            totalPages={totalPages}
            totalElements={totalElements}
            pageSize={filters.size ?? 10}
            onPageChange={(page) => setFilters({ page })}
          />
        </>
      )}

      {/* Delete Confirmation */}
      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Note"
        message="Are you sure you want to delete this note? This action cannot be undone."
        confirmLabel="Delete"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        isLoading={deleting}
      />
    </div>
  );
};

export default Notes;
