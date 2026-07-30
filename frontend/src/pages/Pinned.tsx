import { useCallback, useState } from 'react';
import NoteCard from '../components/NoteCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import Pagination from '../components/Pagination';
import ConfirmModal from '../components/ConfirmModal';
import { useNotes } from '../hooks/useNotes';
import { useToast } from '../context/ToastContext';
import noteService from '../services/noteService';
import type { Note } from '../types/note';
import { FiBookmark } from 'react-icons/fi';

const Pinned: React.FC = () => {
  const { success, error: showError } = useToast();
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { notes, loading, error, totalPages, totalElements, filters, setFilters, refresh } =
    useNotes({ sortBy: 'createdAt', direction: 'desc' });

  const pinnedNotes = notes.filter((n) => n.pinned);

  const handleUpdate = useCallback(() => { refresh(); }, [refresh]);

  const handleDeleteConfirm = async () => {
    if (!deleteId) return;
    setDeleting(true);
    try {
      await noteService.deleteNote(deleteId);
      success('Note deleted');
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
      <div>
        <div className="flex items-center gap-3 mb-1">
          <FiBookmark className="w-6 h-6 text-primary-500 fill-current" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Pinned Notes</h1>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          Notes pinned for quick reference
        </p>
      </div>

      {loading ? (
        <LoadingSkeleton count={6} />
      ) : error ? (
        <EmptyState title="Failed to load" message={error} showCreateButton={false} />
      ) : pinnedNotes.length === 0 ? (
        <EmptyState
          title="No pinned notes"
          message="Click the bookmark icon on any note to pin it for quick access."
          showCreateButton={false}
          icon={<FiBookmark className="w-10 h-10 text-primary-400" />}
        />
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pinnedNotes.map((note) => (
              <NoteCard
                key={note.id}
                note={note}
                onDelete={(id) => setDeleteId(id)}
                onUpdate={handleUpdate as (updated: Note) => void}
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

      <ConfirmModal
        isOpen={!!deleteId}
        title="Delete Note"
        message="Are you sure you want to delete this note?"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteId(null)}
        isLoading={deleting}
      />
    </div>
  );
};

export default Pinned;
