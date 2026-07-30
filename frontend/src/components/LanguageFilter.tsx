import { LANGUAGES } from '../types/note';
import type { Language } from '../types/note';

interface LanguageFilterProps {
  value: Language | '';
  onChange: (value: Language | '') => void;
}

const LanguageFilter: React.FC<LanguageFilterProps> = ({ value, onChange }) => {
  return (
    <select
      id="language-filter"
      value={value}
      onChange={(e) => onChange(e.target.value as Language | '')}
      className="px-3 py-2.5 rounded-xl text-sm
                 bg-white dark:bg-dark-card border border-gray-200 dark:border-dark-border
                 focus:outline-none focus:border-primary-500 focus:ring-1 focus:ring-primary-500
                 text-gray-800 dark:text-gray-200 cursor-pointer transition-all"
    >
      <option value="">All Languages</option>
      {LANGUAGES.map((lang) => (
        <option key={lang} value={lang}>{lang}</option>
      ))}
    </select>
  );
};

export default LanguageFilter;
