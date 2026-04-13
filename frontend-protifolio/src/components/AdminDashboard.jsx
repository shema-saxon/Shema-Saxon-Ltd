// Stub Admin Dashboard - Extend as needed
import { useState } from 'react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('projects');

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-8">Admin Dashboard</h1>
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <button className={`p-6 rounded-2xl font-bold ${activeTab === 'projects' ? 'bg-blue-600 text-white shadow-2xl' : 'bg-white dark:bg-gray-800 border hover:shadow-xl'} transition-all duration-300`}>
            Projects
          </button>
          <button className={`p-6 rounded-2xl font-bold ${activeTab === 'users' ? 'bg-green-600 text-white shadow-2xl' : 'bg-white dark:bg-gray-800 border hover:shadow-xl'} transition-all duration-300`}>
            Users
          </button>
          <button className={`p-6 rounded-2xl font-bold ${activeTab === 'analytics' ? 'bg-purple-600 text-white shadow-2xl' : 'bg-white dark:bg-gray-800 border hover:shadow-xl'} transition-all duration-300`}>
            Analytics
          </button>
          <button className={`p-6 rounded-2xl font-bold ${activeTab === 'settings' ? 'bg-orange-600 text-white shadow-2xl' : 'bg-white dark:bg-gray-800 border hover:shadow-xl'} transition-all duration-300`}>
            Settings
          </button>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
            Welcome to Admin Panel
          </h2>
          <p>Implement CRUD operations here using the backend APIs.</p>
          <div className="mt-8 grid md:grid-cols-3 gap-6">
            <div className="p-6 bg-blue-50 dark:bg-blue-900/20 border-2 border-blue-200 dark:border-blue-800 rounded-2xl">
              <h3 className="text-xl font-bold text-blue-900 dark:text-blue-100 mb-2">Total Projects</h3>
              <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">12</p>
            </div>
            <div className="p-6 bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-2xl">
              <h3 className="text-xl font-bold text-green-900 dark:text-green-100 mb-2">Total Users</h3>
              <p className="text-3xl font-bold text-green-600 dark:text-green-400">25</p>
            </div>
            <div className="p-6 bg-purple-50 dark:bg-purple-900/20 border-2 border-purple-200 dark:border-purple-800 rounded-2xl">
              <h3 className="text-xl font-bold text-purple-900 dark:text-purple-100 mb-2">Messages</h3>
              <p className="text-3xl font-bold text-purple-600 dark:text-purple-400">8</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

