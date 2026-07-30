import { Link } from 'react-router-dom';
import { FiPlusCircle } from 'react-icons/fi';

interface EmptyStateProps {
  title?: string;
  message?: string;
  showCreateButton?: boolean;
  icon?: React.ReactNode;
}

const EmptyState: React.FC<EmptyStateProps> = ({
  title = 'No notes found',
  message = 'Get started by creating your first note.',
  showCreateButton = true,
  icon,
}) => {
  return (
    <div className="flex flex-col items-center justify-center py-20 px-6 text-center animate-fade-in">
      {/* Illustration */}
      <div className="relative mb-6">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary-100 to-purple-100
                        dark:from-primary-900/30 dark:to-purple-900/30
                        flex items-center justify-center">
          {icon || (
            <svg className="w-12 h-12 text-primary-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1
                       1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          )}
        </div>
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-primary-500 opacity-20 animate-ping" />
      </div>

      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
      <p className="text-gray-500 dark:text-gray-400 text-sm max-w-xs mb-8">{message}</p>

      {showCreateButton && (
        <Link
          to="/notes/create"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl font-medium text-sm
                     bg-primary-600 hover:bg-primary-700 text-white shadow-glow
                     transition-all duration-200 hover:-translate-y-0.5"
        >
          <FiPlusCircle className="w-4 h-4" />
          Create Note
        </Link>
      )}
    </div>
  );
};

export default EmptyState;
