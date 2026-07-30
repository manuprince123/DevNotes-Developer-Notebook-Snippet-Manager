import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import noteService from '../services/noteService';
import type { Note } from '../types/note';
import { LANGUAGE_COLORS, CATEGORY_COLORS } from '../types/note';
import CodeEditor from '../components/CodeEditor';
import TagChips from '../components/TagChips';
import ConfirmModal from '../components/ConfirmModal';
import { useToast } from '../context/ToastContext';
import {
  FiArrowLeft, FiEdit2, FiTrash2, FiHeart, FiBookmark,
  FiCalendar, FiCode,
} from 'react-icons/fi';

const ViewNote: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [note, setNote] = useState<Note | null>(null);
  const [loading, setLoading] = useState(true);
  const [showDelete, setShowDelete] = useState(false);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const fetchNote = async () => {
      if (!id) return;
      try {
        const data = await noteService.getNoteById(id);
        setNote(data);
      } catch (err) {
        showError(err instanceof Error ? err.message : 'Note not found');
        navigate('/notes');
      } finally {
        setLoading(false);
      }
    };
    void fetchNote();
  }, [id]); // eslint-disable-line

  const handleToggleFavorite = async () => {
    if (!note) return;
    try {
      const updated = await noteService.toggleFavorite(note.id);
      setNote(updated);
      success(updated.favorite ? 'Added to favorites' : 'Removed from favorites');
    } catch {
      showError('Failed to update favorite');
    }
  };

  const handleTogglePin = async () => {
    if (!note) return;
    try {
      const updated = await noteService.togglePin(note.id);
      setNote(updated);
      success(updated.pinned ? 'Note pinned' : 'Note unpinned');
    } catch {
      showError('Failed to update pin');
    }
  };

  const handleDelete = async () => {
    if (!note) return;
    setDeleting(true);
    try {
      await noteService.deleteNote(note.id);
      success('Note deleted');
      navigate('/notes');
    } catch {
      showError('Failed to delete note');
    } finally {
      setDeleting(false);
      setShowDelete(false);
    }
  };

  const formatDate = (dateStr: string) =>
    new Date(dateStr).toLocaleDateString('en-US', {
      weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
    });

  if (loading) {
    return (
      <div className="max-w-3xl mx-auto animate-pulse space-y-6">
        <div className="h-8 w-48 bg-gray-200 dark:bg-dark-border rounded-lg" />
        <div className="h-64 bg-gray-200 dark:bg-dark-card rounded-2xl" />
        <div className="h-96 bg-gray-200 dark:bg-dark-card rounded-2xl" />
      </div>
    );
  }

  if (!note) return null;

  return (
    <div className="max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white
                       hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors flex-shrink-0"
          >
            <FiArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{note.title}</h1>
            <div className="flex items-center gap-2 mt-1 text-xs text-gray-400">
              <FiCalendar className="w-3.5 h-3.5" />
              {formatDate(note.createdAt)}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={handleToggleFavorite}
            className={`p-2 rounded-xl transition-all ${note.favorite
              ? 'text-red-500 bg-red-50 dark:bg-red-900/20'
              : 'text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20'}`}
            title="Toggle favorite"
          >
            <FiHeart className={`w-5 h-5 ${note.favorite ? 'fill-current' : ''}`} />
          </button>
          <button
            onClick={handleTogglePin}
            className={`p-2 rounded-xl transition-all ${note.pinned
              ? 'text-primary-500 bg-primary-50 dark:bg-primary-900/20'
              : 'text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20'}`}
            title="Toggle pin"
          >
            <FiBookmark className={`w-5 h-5 ${note.pinned ? 'fill-current' : ''}`} />
          </button>
          <Link
            to={`/notes/${note.id}/edit`}
            className="p-2 rounded-xl text-gray-400 hover:text-primary-500 hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all"
            title="Edit note"
          >
            <FiEdit2 className="w-5 h-5" />
          </Link>
          <button
            onClick={() => setShowDelete(true)}
            className="p-2 rounded-xl text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all"
            title="Delete note"
          >
            <FiTrash2 className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Meta Card */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6">
        <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">
          {note.description}
        </p>

        <div className="flex flex-wrap items-center gap-3">
          <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold
                           ${LANGUAGE_COLORS[note.language as keyof typeof LANGUAGE_COLORS]}`}>
            <FiCode className="w-3.5 h-3.5" />
            {note.language}
          </span>
          <span className={`px-3 py-1.5 rounded-lg text-sm font-medium
                           ${CATEGORY_COLORS[note.category as keyof typeof CATEGORY_COLORS]}`}>
            {note.category}
          </span>
          {note.tags && note.tags.length > 0 && <TagChips tags={note.tags} />}
        </div>
      </div>

      {/* Code Block */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border overflow-hidden">
        <CodeEditor value={note.code} language={note.language} readOnly />
      </div>

      {/* Delete Modal */}
      <ConfirmModal
        isOpen={showDelete}
        title="Delete Note"
        message={`Are you sure you want to permanently delete "${note.title}"?`}
        onConfirm={handleDelete}
        onCancel={() => setShowDelete(false)}
        isLoading={deleting}
      />
    </div>
  );
};

export default ViewNote;
