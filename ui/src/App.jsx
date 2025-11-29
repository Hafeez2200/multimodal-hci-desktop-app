import { useState } from "react";

import Dashboard from "./pages/Dashboard";
import History from "./pages/History";
import Settings from "./pages/Settings";
import Tutorial from "./pages/Tutorial";

import Navbar from "./components/Navbar";
import { Activity, Cpu,BookOpen } from 'lucide-react';
import { History as HistoryIcon, Settings as SettingsIcon } from 'lucide-react';


// Main App Component
const App = () => {
  const [page, setPage] = useState('dashboard');

  const renderPage = () => {
    switch (page) {
      case 'dashboard': return <Dashboard />;
      case 'history': return <History />;
      case 'settings': return <Settings />;
      case 'tutorial': return <Tutorial />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="h-screen bg-linear-to-br from-slate-900 via-slate-800 to-slate-900 text-white flex flex-col overflow-hidden">
      {/* Header with Title and Navigation */}
      <header className="flex items-center justify-between px-6 py-3 border-b border-slate-700">
        <div className="flex items-center gap-3">
          <div className="bg-blue-500 p-2 rounded-lg">
            <Cpu className="w-5 h-5" />
          </div>
          <h1 className="text-xl font-bold">Capstone Assistant</h1>
        </div>

        {/* Navigation */}
        <nav className="flex gap-2">
          <button
            onClick={() => setPage('dashboard')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              page === 'dashboard'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <Activity className="w-4 h-4" />
            Dashboard
          </button>
          <button
            onClick={() => setPage('history')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              page === 'history'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <HistoryIcon className="w-4 h-4" />
            History
          </button>
          <button
            onClick={() => setPage('settings')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              page === 'settings'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
            Settings
          </button>
          <button
            onClick={() => setPage('tutorial')}
            className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
              page === 'tutorial'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            <BookOpen className="w-4 h-4" />
            
            Tutorial
          </button>
        </nav>
      </header>

      {/* Page Content */}
      {renderPage()}
    </div>
  );
};

export default App;