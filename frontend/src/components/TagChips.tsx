import React from 'react';

interface TagChipsProps {
  tags: string[];
  limit?: number;
  removable?: boolean;
  onRemove?: (tag: string) => void;
}

const TagChips: React.FC<TagChipsProps> = ({
  tags,
  limit,
  removable = false,
  onRemove,
}) => {
  const displayed = limit ? tags.slice(0, limit) : tags;
  const hidden    = limit ? tags.length - limit : 0;

  return (
    <div className="flex flex-wrap gap-1.5">
      {displayed.map((tag) => (
        <span
          key={tag}
          className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium
                     bg-primary-100 text-primary-700 dark:bg-primary-900/30 dark:text-primary-300
                     border border-primary-200 dark:border-primary-800 transition-colors"
        >
          #{tag}
          {removable && onRemove && (
            <button
              type="button"
              onClick={() => onRemove(tag)}
              className="ml-0.5 hover:text-red-500 transition-colors text-xs leading-none"
              aria-label={`Remove tag ${tag}`}
            >
              ×
            </button>
          )}
        </span>
      ))}
      {hidden > 0 && (
        <span className="px-2.5 py-0.5 rounded-full text-xs font-medium
                         bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
          +{hidden} more
        </span>
      )}
    </div>
  );
};

export default TagChips;
