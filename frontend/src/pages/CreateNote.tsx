import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import NoteForm from '../components/NoteForm';
import noteService from '../services/noteService';
import type { NoteRequest } from '../types/note';
import { useToast } from '../context/ToastContext';
import { FiArrowLeft } from 'react-icons/fi';

const CreateNote: React.FC = () => {
  const navigate = useNavigate();
  const { success, error } = useToast();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (data: NoteRequest) => {
    setIsLoading(true);
    try {
      const created = await noteService.createNote(data);
      success('Note created successfully!');
      navigate(`/notes/${created.id}`);
    } catch (err) {
      error(err instanceof Error ? err.message : 'Failed to create note');
    } finally {
      setIsLoading(false);
    }
  };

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
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Create Note</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-0.5">
            Save a new code snippet or developer note
          </p>
        </div>
      </div>

      {/* Form Card */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6 shadow-card-light dark:shadow-card-dark">
        <NoteForm onSubmit={handleSubmit} isLoading={isLoading} submitLabel="Create Note" />
      </div>
    </div>
  );
};

export default CreateNote;
