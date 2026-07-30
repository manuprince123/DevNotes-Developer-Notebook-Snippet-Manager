import React from 'react';
import { Link } from 'react-router-dom';
import { FiHeart, FiBookmark, FiTrash2, FiEdit2, FiCode } from 'react-icons/fi';
import type { Note } from '../types/note';
import { LANGUAGE_COLORS, CATEGORY_COLORS } from '../types/note';
import TagChips from './TagChips';
import { useToast } from '../context/ToastContext';
import noteService from '../services/noteService';
import { useState } from 'react';

interface NoteCardProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: (updated: Note) => void;
}

const NoteCard: React.FC<NoteCardProps> = ({ note, onDelete, onUpdate }) => {
  const { success, error } = useToast();
  const [loadingFav, setLoadingFav] = useState(false);
  const [loadingPin, setLoadingPin] = useState(false);

  const handleToggleFavorite = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLoadingFav(true);
    try {
      const updated = await noteService.toggleFavorite(note.id);
      onUpdate(updated);
      success(updated.favorite ? 'Added to favorites' : 'Removed from favorites');
    } catch {
      error('Failed to update favorite');
    } finally {
      setLoadingFav(false);
    }
  };

  const handleTogglePin = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setLoadingPin(true);
    try {
      const updated = await noteService.togglePin(note.id);
      onUpdate(updated);
      success(updated.pinned ? 'Note pinned' : 'Note unpinned');
    } catch {
      error('Failed to update pin');
    } finally {
      setLoadingPin(false);
    }
  };

  const formatDate = (dateStr: string) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  return (
    <div className="group relative bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border
                    shadow-card-light dark:shadow-card-dark hover:shadow-glow transition-all duration-300
                    hover:-translate-y-1 animate-fade-in overflow-hidden">
      {/* Top accent line */}
      <div className="h-1 bg-gradient-to-r from-primary-500 to-purple-500" />

      <div className="p-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <Link to={`/notes/${note.id}`} className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white text-base leading-snug
                           truncate hover:text-primary-600 dark:hover:text-primary-400 transition-colors">
              {note.title}
            </h3>
          </Link>
          {/* Pin indicator */}
          {note.pinned && (
            <span className="text-primary-500 flex-shrink-0">
              <FiBookmark className="w-4 h-4 fill-current" />
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed line-clamp-2 mb-4">
          {note.description}
        </p>

        {/* Badges */}
        <div className="flex items-center gap-2 mb-4 flex-wrap">
          <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold
                           ${LANGUAGE_COLORS[note.language as keyof typeof LANGUAGE_COLORS] || 'bg-gray-100 text-gray-600'}`}>
            <FiCode className="w-3 h-3" />
            {note.language}
          </span>
          <span className={`px-2.5 py-1 rounded-lg text-xs font-medium
                           ${CATEGORY_COLORS[note.category as keyof typeof CATEGORY_COLORS] || 'bg-gray-100 text-gray-600'}`}>
            {note.category}
          </span>
        </div>

        {/* Tags */}
        {note.tags && note.tags.length > 0 && (
          <div className="mb-4">
            <TagChips tags={note.tags} limit={3} />
          </div>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-3 border-t border-gray-100 dark:border-dark-border">
          <span className="text-xs text-gray-400">
            {formatDate(note.createdAt)}
          </span>
          <div className="flex items-center gap-1">
            {/* Favorite */}
            <button
              onClick={handleToggleFavorite}
              disabled={loadingFav}
              className={`p-1.5 rounded-lg transition-all duration-200
                         hover:bg-red-50 dark:hover:bg-red-900/20
                         ${note.favorite ? 'text-red-500' : 'text-gray-400 hover:text-red-500'}`}
              title="Toggle favorite"
            >
              <FiHeart className={`w-4 h-4 ${note.favorite ? 'fill-current' : ''}`} />
            </button>

            {/* Pin */}
            <button
              onClick={handleTogglePin}
              disabled={loadingPin}
              className={`p-1.5 rounded-lg transition-all duration-200
                         hover:bg-primary-50 dark:hover:bg-primary-900/20
                         ${note.pinned ? 'text-primary-500' : 'text-gray-400 hover:text-primary-500'}`}
              title="Toggle pin"
            >
              <FiBookmark className={`w-4 h-4 ${note.pinned ? 'fill-current' : ''}`} />
            </button>

            {/* Edit */}
            <Link
              to={`/notes/${note.id}/edit`}
              onClick={(e) => e.stopPropagation()}
              className="p-1.5 rounded-lg text-gray-400 hover:text-primary-500
                         hover:bg-primary-50 dark:hover:bg-primary-900/20 transition-all duration-200"
              title="Edit note"
            >
              <FiEdit2 className="w-4 h-4" />
            </Link>

            {/* Delete */}
            <button
              onClick={(e) => { e.preventDefault(); onDelete(note.id); }}
              className="p-1.5 rounded-lg text-gray-400 hover:text-red-500
                         hover:bg-red-50 dark:hover:bg-red-900/20 transition-all duration-200"
              title="Delete note"
            >
              <FiTrash2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NoteCard;
