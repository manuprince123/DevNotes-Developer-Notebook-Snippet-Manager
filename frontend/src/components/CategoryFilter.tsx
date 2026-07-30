import { CATEGORIES } from '../types/note';
import type { Category } from '../types/note';

interface CategoryFilterProps {
  value: Category | '';
  onChange: (value: Category | '') => void;
}

const CategoryFilter: React.FC<CategoryFilterProps> = ({ value, onChange }) => {
  return (
    <select
      id="category-filter"
      value={value}
      onChange={(e) => onChange(e.target.value as Category | '')}
      className="px-3 py-2.5 rounded-xl text-sm
                 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border
                 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500
                 text-gray-800 dark:text-gray-200 cursor-pointer transition-all"
    >
      <option value="">All Categories</option>
      {CATEGORIES.map((cat) => (
        <option key={cat} value={cat}>{cat}</option>
      ))}
    </select>
  );
};

export default CategoryFilter;
