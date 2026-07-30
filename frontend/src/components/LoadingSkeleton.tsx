const LoadingSkeleton: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array.from({ length: count }).map((_, i) => (
        <div
          key={i}
          className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border
                     overflow-hidden shadow-card-light dark:shadow-card-dark"
        >
          <div className="h-1 bg-gradient-to-r from-gray-200 dark:from-dark-border to-transparent" />
          <div className="p-5 space-y-3 animate-pulse">
            <div className="h-5 bg-gray-200 dark:bg-dark-border rounded-lg w-3/4" />
            <div className="h-4 bg-gray-200 dark:bg-dark-border rounded-lg w-full" />
            <div className="h-4 bg-gray-200 dark:bg-dark-border rounded-lg w-2/3" />
            <div className="flex gap-2 pt-1">
              <div className="h-6 w-16 bg-gray-200 dark:bg-dark-border rounded-lg" />
              <div className="h-6 w-20 bg-gray-200 dark:bg-dark-border rounded-lg" />
            </div>
            <div className="flex gap-2 pt-1">
              <div className="h-5 w-12 bg-gray-200 dark:bg-dark-border rounded-full" />
              <div className="h-5 w-16 bg-gray-200 dark:bg-dark-border rounded-full" />
            </div>
            <div className="pt-2 border-t border-gray-100 dark:border-dark-border flex justify-between">
              <div className="h-4 w-20 bg-gray-200 dark:bg-dark-border rounded-lg" />
              <div className="h-4 w-16 bg-gray-200 dark:bg-dark-border rounded-lg" />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default LoadingSkeleton;
