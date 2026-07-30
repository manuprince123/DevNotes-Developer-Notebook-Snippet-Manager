import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6 animate-fade-in">
      {/* Giant 404 */}
      <div className="relative mb-6">
        <p className="text-[8rem] font-extrabold leading-none
                      bg-gradient-to-br from-primary-500 to-purple-600 bg-clip-text text-transparent
                      select-none">
          404
        </p>
        <div className="absolute inset-0 blur-3xl bg-primary-500/10 -z-10" />
      </div>

      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
        Page Not Found
      </h1>
      <p className="text-gray-500 dark:text-gray-400 text-sm max-w-sm mb-8">
        The page you're looking for doesn't exist or has been moved.
      </p>

      <div className="flex gap-4">
        <Link
          to="/"
          className="px-6 py-3 rounded-xl bg-primary-600 hover:bg-primary-700 text-white text-sm font-medium
                     shadow-glow-sm hover:shadow-glow transition-all"
        >
          Go Home
        </Link>
        <Link
          to="/notes"
          className="px-6 py-3 rounded-xl border border-gray-200 dark:border-dark-border
                     text-gray-700 dark:text-gray-300 text-sm font-medium
                     hover:bg-gray-100 dark:hover:bg-dark-hover transition-colors"
        >
          View Notes
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
