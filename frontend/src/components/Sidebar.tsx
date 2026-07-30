import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FiHome, FiGrid, FiFileText, FiPlusCircle,
  FiHeart, FiBookmark, FiSettings,
} from 'react-icons/fi';

interface NavItem {
  to: string;
  icon: React.ReactNode;
  label: string;
  end?: boolean;
}

const navItems: NavItem[] = [
  { to: '/',          icon: <FiHome />,       label: 'Home',      end: true },
  { to: '/dashboard', icon: <FiGrid />,       label: 'Dashboard' },
  { to: '/notes',     icon: <FiFileText />,   label: 'All Notes' },
  { to: '/notes/create', icon: <FiPlusCircle />, label: 'New Note' },
  { to: '/favorites', icon: <FiHeart />,      label: 'Favorites' },
  { to: '/pinned',    icon: <FiBookmark />,   label: 'Pinned' },
  { to: '/settings',  icon: <FiSettings />,   label: 'Settings' },
];

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen }) => {
  return (
    <aside
      className={`
        fixed top-16 left-0 h-[calc(100vh-4rem)] w-64 z-20
        bg-white dark:bg-dark-card border-r border-gray-200 dark:border-dark-border
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        overflow-y-auto
      `}
    >
      <nav className="p-4 space-y-1">
        <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-3 mb-3">
          Navigation
        </p>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.end}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium
               transition-all duration-200 group
               ${isActive
                 ? 'bg-primary-600 text-white shadow-glow-sm'
                 : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-dark-hover hover:text-gray-900 dark:hover:text-white'
               }`
            }
          >
            <span className="w-5 h-5 flex-shrink-0">{item.icon}</span>
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer Info */}
      <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200 dark:border-dark-border">
        <p className="text-xs text-gray-400 text-center">DevNotes v1.0.0</p>
      </div>
    </aside>
  );
};

export default Sidebar;
