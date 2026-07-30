import { useEffect, useState } from 'react';
import {
  FiFileText, FiHeart, FiBookmark, FiCode,
  FiTrendingUp, FiDatabase, FiCpu,
} from 'react-icons/fi';
import DashboardCard from '../components/DashboardCard';
import noteService from '../services/noteService';
import type { DashboardStats } from '../types/note';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const data = await noteService.getDashboardStats();
        setStats(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load stats');
      } finally {
        setLoading(false);
      }
    };
    void fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="space-y-6 animate-pulse">
        <div className="h-8 w-48 bg-gray-200 dark:bg-dark-border rounded-lg" />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-32 bg-gray-200 dark:bg-dark-card rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="w-16 h-16 rounded-full bg-red-100 dark:bg-red-900/20 flex items-center justify-center mx-auto mb-4">
            <FiCpu className="w-8 h-8 text-red-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Backend not connected</h3>
          <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">{error}</p>
          <p className="text-xs text-gray-400">Make sure the Spring Boot server is running on port 8080</p>
        </div>
      </div>
    );
  }

  const primaryCards = [
    {
      title: 'Total Notes',
      value: stats?.totalNotes ?? 0,
      icon: <FiFileText />,
      color: 'bg-gradient-to-br from-primary-500 to-primary-700',
      subtitle: 'All time',
    },
    {
      title: 'Favorites',
      value: stats?.favorites ?? 0,
      icon: <FiHeart />,
      color: 'bg-gradient-to-br from-red-400 to-red-600',
      subtitle: 'Starred notes',
    },
    {
      title: 'Pinned',
      value: stats?.pinned ?? 0,
      icon: <FiBookmark />,
      color: 'bg-gradient-to-br from-yellow-400 to-yellow-600',
      subtitle: 'Quick access',
    },
    {
      title: 'Languages',
      value: 8,
      icon: <FiCode />,
      color: 'bg-gradient-to-br from-green-400 to-green-600',
      subtitle: 'Supported',
    },
  ];

  const languageCards = [
    { title: 'Java',       value: stats?.java ?? 0,       color: 'bg-orange-500', icon: '☕' },
    { title: 'TypeScript', value: stats?.typescript ?? 0, color: 'bg-blue-600',   icon: '🔷' },
    { title: 'Python',     value: stats?.python ?? 0,     color: 'bg-blue-400',   icon: '🐍' },
    { title: 'JavaScript', value: stats?.javascript ?? 0, color: 'bg-yellow-500', icon: '⚡' },
    { title: 'C++',        value: stats?.cpp ?? 0,        color: 'bg-purple-500', icon: '⚙️' },
    { title: 'SQL',        value: stats?.sql ?? 0,        color: 'bg-green-600',  icon: '🗄️' },
    { title: 'HTML',       value: stats?.html ?? 0,       color: 'bg-red-500',    icon: '🌐' },
    { title: 'CSS',        value: stats?.css ?? 0,        color: 'bg-pink-500',   icon: '🎨' },
  ];

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
          <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Your notes at a glance</p>
        </div>
        <Link
          to="/notes/create"
          className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-medium
                     shadow-glow-sm hover:shadow-glow transition-all"
        >
          + New Note
        </Link>
      </div>

      {/* Primary Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {primaryCards.map((card) => (
          <DashboardCard key={card.title} {...card} />
        ))}
      </div>

      {/* Language Breakdown */}
      <div>
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
          <FiTrendingUp className="text-primary-500" />
          Notes by Language
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
          {languageCards.map((lang) => (
            <Link
              key={lang.title}
              to={`/notes?language=${lang.title}`}
              className="bg-white dark:bg-dark-card rounded-2xl border border-gray-200 dark:border-dark-border
                         p-4 text-center hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
            >
              <div className={`w-10 h-10 rounded-xl ${lang.color} flex items-center justify-center mx-auto mb-2 text-lg`}>
                {lang.icon}
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">{lang.value}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">{lang.title}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Quick Links */}
      <div className="bg-gradient-to-br from-primary-600 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-4">
          <FiDatabase className="w-6 h-6" />
          <h2 className="text-lg font-semibold">Quick Actions</h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { to: '/notes', label: 'All Notes' },
            { to: '/favorites', label: 'Favorites' },
            { to: '/pinned', label: 'Pinned' },
            { to: '/notes/create', label: 'New Note' },
          ].map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="bg-white/10 hover:bg-white/20 rounded-xl px-4 py-3 text-sm font-medium
                         text-center transition-colors backdrop-blur-sm"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
