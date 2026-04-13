import { useState, useEffect } from 'react';
import { Sun, Moon, Menu, User, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
  const [darkMode, setDarkMode] = useState(false);
  const { user, logout } = useAuth();

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('light');
    }
  }, [darkMode]);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode') === 'true';
    setDarkMode(saved);
  }, []);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);


    localStorage.setItem('light', newMode);
  };

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md z-50 border-b border-gray-200 dark:border-gray-700 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4 md:py-6">
          <a href="#home" className="text-2xl md:text-3xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent hover:from-purple-500 hover:via-pink-500 hover:to-blue-500 transition-all duration-300">
            Shema Saxon
          </a>

          <div className="hidden md:flex items-center space-x-8">
            <a href="#about" className="text-lg hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">About</a>
            <a href="#skills" className="text-lg hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">Skills</a>
            <a href="#projects" className="text-lg hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">Projects</a>
            <a href="#contact" className="text-lg hover:text-purple-600 dark:hover:text-purple-400 font-medium transition-colors duration-200">Contact</a>
            {user?.role === 'admin' && (
              <a href="#admin" className="text-lg hover:text-red-600 dark:hover:text-red-400 font-medium transition-colors duration-200">Admin</a>
            )}
          </div>

          <div className="flex items-center space-x-4">
            <button 
              onClick={toggleDarkMode} 
              className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors duration-200"
              title="Toggle dark mode"
            >
              {darkMode ? <Sun size={20} className="text-yellow-500" /> : <Moon size={20} className="text-gray-800 dark:text-gray-200" />}
            </button>  




{user && (
              <div className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors">
                <img src={user.profileImage || '/default-avatar.png'} alt="Profile" className="w-8 h-8 rounded-full" />
                <span className="hidden sm:inline font-medium">{user.name}</span>
                <button onClick={logout} className="p-1 hover:text-red-500 transition-colors">
                  <LogOut size={18} />
                </button>
              </div>
            )}

            <button className="md:hidden p-2">
              <Menu size={24} />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

