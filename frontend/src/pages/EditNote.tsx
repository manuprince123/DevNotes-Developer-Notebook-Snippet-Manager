import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import NoteForm from '../components/NoteForm';
import noteService from '../services/noteService';
import type { Note, NoteRequest } from '../types/note';
import { useToast } from '../context/ToastContext';
import { FiArrowLeft } from 'react-icons/fi';

const EditNote: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { success, error: showError } = useToast();
  const [note, setNote] = useState<Note | null>(null);
  const [fetching, setFetching] = useState(true);
  const [isLoading, setIsLoading] = useState(false);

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
        setFetching(false);
      }
    };
    void fetchNote();
  }, [id]); // eslint-disable-line

  const handleSubmit = async (data: NoteRequest) => {
    if (!id) return;
    setIsLoading(true);
    try {
      await noteService.updateNote(id, data);
      success('Note updated successfully!');
      navigate(`/notes/${id}`);
    } catch (err) {
      showError(err instanceof Error ? err.message : 'Failed to update note');
    } finally {
      setIsLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="max-w-3xl mx-auto animate-pulse space-y-4">
        <div className="h-8 w-48 bg-gray-200 dark:bg-dark-border rounded-lg" />
        <div className="h-96 bg-gray-200 dark:bg-dark-card rounded-2xl" />
      </div>
    );
  }

  if (!note) return null;

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <button
          onClick={() => navigate(-1)}
          className="p-2 rounded-xl text-gray-500 hover:text-gray-900 dark:hover:text-white
                     hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          <FiArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Edit Note</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5 truncate max-w-xs">
            {note.title}
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6 shadow-card-light dark:shadow-card-dark">
        <NoteForm
          defaultValues={note}
          onSubmit={handleSubmit}
          isLoading={isLoading}
          submitLabel="Save Changes"
        />
      </div>
    </div>
  );
};

export default EditNote;
