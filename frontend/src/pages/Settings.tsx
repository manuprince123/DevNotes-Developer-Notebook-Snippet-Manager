import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon, FiSettings } from 'react-icons/fi';

const Settings: React.FC = () => {
  const { theme, toggleTheme, isDark } = useTheme();

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <FiSettings className="w-6 h-6 text-primary-500" />
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm">Customize your DevNotes experience</p>
        </div>
      </div>

      {/* Appearance */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">Appearance</h2>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {isDark ? <FiMoon className="w-5 h-5 text-primary-400" /> : <FiSun className="w-5 h-5 text-yellow-500" />}
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-white">Theme</p>
              <p className="text-xs text-gray-500 dark:text-gray-400">
                Currently using {theme} mode
              </p>
            </div>
          </div>
          <button
            id="settings-theme-toggle"
            onClick={toggleTheme}
            className={`relative w-12 h-6 rounded-full transition-colors duration-300
                       ${isDark ? 'bg-primary-600' : 'bg-gray-200'}`}
          >
            <span
              className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-md
                          transition-transform duration-300 ${isDark ? 'translate-x-6' : 'translate-x-0'}`}
            />
          </button>
        </div>
      </div>

      {/* About */}
      <div className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border p-6">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white mb-4">About</h2>
        <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
          <div className="flex justify-between">
            <span>Version</span>
            <span className="font-medium text-gray-900 dark:text-white">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Backend</span>
            <span className="font-medium text-gray-900 dark:text-white">Spring Boot 3 + MongoDB</span>
          </div>
          <div className="flex justify-between">
            <span>Frontend</span>
            <span className="font-medium text-gray-900 dark:text-white">React 19 + Vite + TypeScript</span>
          </div>
          <div className="flex justify-between">
            <span>API URL</span>
            <span className="font-mono text-xs text-primary-500">
              {import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
