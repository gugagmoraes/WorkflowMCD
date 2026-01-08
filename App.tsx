import React, { useState, useEffect } from 'react';
import { VideoData, VideoStatus, VideoTheme } from './types';
import { INITIAL_DATA } from './constants';
import { 
  BarChart2, Sun, Moon, Download, Printer, List, Video,
  LayoutGrid, Calendar as CalendarIcon, Zap
} from './components/Icons';

import ProgressBar from './components/ProgressBar';
import VideoDetailModal from './components/VideoDetailModal';
import AnalyticsModal from './components/AnalyticsModal';
import Sidebar from './components/Sidebar';
import CalendarGrid from './components/CalendarGrid';
import FocusDashboard from './components/FocusDashboard';
import VideoTypeBadge from './components/VideoTypeBadge';

type TabView = 'Focus' | 'Calendar' | 'List';

function App() {
  // State
  const [videos, setVideos] = useState<VideoData[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<VideoData | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [showSidebar, setShowSidebar] = useState(false);
  const [darkMode, setDarkMode] = useState(false);
  
  // Navigation State
  const [activeTab, setActiveTab] = useState<TabView>('Calendar');
  const [currentDate, setCurrentDate] = useState(new Date(2026, 0, 1)); // Start Jan 2026
  const [todayDate] = useState(new Date(2026, 0, 14)); // Simulating "Today" is Jan 14th

  // Filters (Only apply to List view mostly)
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTheme, setFilterTheme] = useState<VideoTheme | 'All'>('All');
  const [filterStatus, setFilterStatus] = useState<VideoStatus | 'All'>('All');

  // Initialization & Persistence
  useEffect(() => {
    const savedData = localStorage.getItem('contentCalendarData');
    if (savedData) {
      setVideos(JSON.parse(savedData));
    } else {
      setVideos(INITIAL_DATA);
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark' || (!savedTheme && window.matchMedia('(prefers-color-scheme: dark)').matches)) {
      setDarkMode(true);
      document.documentElement.classList.add('dark');
    }
  }, []);

  useEffect(() => {
    if (videos.length > 0) {
      localStorage.setItem('contentCalendarData', JSON.stringify(videos));
    }
  }, [videos]);

  const toggleDarkMode = () => {
    const newMode = !darkMode;
    setDarkMode(newMode);
    if (newMode) {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    }
  };

  const handleUpdateStatus = (id: string, newStatus: VideoStatus) => {
    setVideos(prev => prev.map(v => v.id === id ? { ...v, status: newStatus } : v));
    if (selectedVideo && selectedVideo.id === id) {
      setSelectedVideo(prev => prev ? { ...prev, status: newStatus } : null);
    }
  };

  const handleToggleChecklist = (videoId: string, itemId: string) => {
    setVideos(prev => prev.map(v => {
      if (v.id === videoId) {
        return {
          ...v,
          checklist: v.checklist.map(item => item.id === itemId ? { ...item, checked: !item.checked } : item)
        };
      }
      return v;
    }));
    
    if (selectedVideo && selectedVideo.id === videoId) {
      setSelectedVideo(prev => {
        if (!prev) return null;
        return {
          ...prev,
          checklist: prev.checklist.map(item => item.id === itemId ? { ...item, checked: !item.checked } : item)
        };
      });
    }
  };

  const handleExport = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(videos, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "content_calendar_backup.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
  };

  // Calendar Navigation
  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };
  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  // Logic for Focus Tab
  const getTodayVideos = () => {
    // In a real app, use new Date(). For simulation:
    const day = todayDate.getDate().toString().padStart(2, '0');
    const month = (todayDate.getMonth() + 1).toString().padStart(2, '0');
    const dateString = `${day}/${month}`;
    
    return videos.filter(v => v.dateStr === dateString);
  };

  // Logic for List View Filters
  const publishedCount = videos.filter(v => v.status === 'published').length;
  const filteredVideos = videos.filter(v => {
    const matchesSearch = v.title.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesTheme = filterTheme === 'All' || v.theme === filterTheme;
    const matchesStatus = filterStatus === 'All' || v.status === filterStatus;
    return matchesSearch && matchesTheme && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-indigo-500/30">
      
      {/* HEADER */}
      <header className="sticky top-0 z-30 glass-panel border-b border-zinc-200 dark:border-zinc-800 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            
            {/* Logo Area */}
            <div className="flex items-center gap-4">
              <div className="relative group cursor-pointer">
                {/* Logo Glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition duration-500"></div>
                
                {/* Geometric Logo Container - Reduced Padding to maximize icon size */}
                <div className="relative bg-zinc-900 border border-zinc-800 p-1.5 rounded-2xl flex items-center justify-center h-12 w-12 shadow-2xl">
                   {/* Custom Geometric MCD Logo - Scaled Up */}
                   <svg width="100%" height="100%" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                     <defs>
                       <linearGradient id="logo_gradient" x1="4" y1="10" x2="36" y2="30" gradientUnits="userSpaceOnUse">
                         <stop stopColor="#6366f1" />
                         <stop offset="1" stopColor="#ec4899" />
                       </linearGradient>
                     </defs>
                     {/* Abstract M / Pulse shape - Thicker Stroke and wider coordinates */}
                     <path d="M6 12 L15 28 L24 12 L34 28" stroke="url(#logo_gradient)" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"/>
                   </svg>
                </div>
              </div>
              
              <div className="flex flex-col">
                <h1 className="text-xl font-black text-zinc-900 dark:text-white leading-none tracking-tight">
                  Workflow<span className="text-indigo-600 dark:text-indigo-400">MCD</span>
                </h1>
                <p className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 mt-1">
                  Creator OS • <span className="text-pink-500">Fitness Q1</span>
                </p>
              </div>
            </div>

            {/* View Switcher Tabs (Center) */}
            <div className="flex p-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl w-full md:w-auto">
              <button 
                onClick={() => setActiveTab('Focus')}
                className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'Focus' ? 'bg-white dark:bg-zinc-800 text-indigo-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <Zap size={14} /> Focus
              </button>
              <button 
                onClick={() => setActiveTab('Calendar')}
                className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'Calendar' ? 'bg-white dark:bg-zinc-800 text-indigo-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <CalendarIcon size={14} /> Calendar
              </button>
              <button 
                onClick={() => setActiveTab('List')}
                className={`flex-1 md:flex-none px-4 py-1.5 rounded-lg text-sm font-bold transition-all flex items-center gap-2 ${activeTab === 'List' ? 'bg-white dark:bg-zinc-800 text-indigo-600 shadow-sm' : 'text-zinc-500 hover:text-zinc-700 dark:hover:text-zinc-300'}`}
              >
                <LayoutGrid size={14} /> List
              </button>
            </div>

            {/* Actions Area */}
            <div className="flex flex-col sm:flex-row items-center gap-6 w-full md:w-auto">
              <div className="hidden lg:block">
                 <ProgressBar current={publishedCount} total={videos.length} />
              </div>
              
              <div className="flex items-center gap-2 p-1 bg-zinc-100 dark:bg-zinc-800/50 rounded-xl border border-zinc-200 dark:border-zinc-800">
                <button 
                  onClick={() => setShowAnalytics(true)}
                  className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-all"
                  title="Analytics"
                >
                  <BarChart2 size={18} />
                </button>
                <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-700"></div>
                <button 
                  onClick={() => setShowSidebar(!showSidebar)}
                  className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-indigo-600 dark:hover:text-indigo-300 hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-all"
                  title="Guide"
                >
                  <List size={18} />
                </button>
                <div className="w-px h-4 bg-zinc-300 dark:bg-zinc-700"></div>
                <button 
                  onClick={toggleDarkMode} 
                  className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-amber-500 dark:hover:text-amber-300 hover:bg-white dark:hover:bg-zinc-700 rounded-lg transition-all"
                >
                  {darkMode ? <Sun size={18} /> : <Moon size={18} />}
                </button>
              </div>
            </div>

          </div>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className={`flex-grow transition-all duration-300 ${showSidebar ? 'mr-0 lg:mr-80' : ''}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 h-full flex flex-col">
          
          {/* View Render Logic */}
          {activeTab === 'Focus' && (
            <div className="animate-fade-in">
              <div className="mb-6 flex justify-between items-end">
                 <div>
                   <h2 className="text-3xl font-bold text-zinc-900 dark:text-white">Hoje, 14 de Janeiro</h2>
                   <p className="text-zinc-500">Seu plano de execução diário.</p>
                 </div>
              </div>
              <FocusDashboard 
                videos={getTodayVideos()} 
                onVideoClick={setSelectedVideo}
                onToggleChecklist={handleToggleChecklist}
              />
            </div>
          )}

          {activeTab === 'Calendar' && (
            <div className="h-full flex flex-col flex-grow min-h-[700px]">
               <CalendarGrid 
                 videos={videos}
                 currentDate={currentDate}
                 onPrevMonth={handlePrevMonth}
                 onNextMonth={handleNextMonth}
                 onVideoClick={setSelectedVideo}
               />
            </div>
          )}

          {activeTab === 'List' && (
            <div className="animate-fade-in">
              {/* Controls */}
              <div className="flex flex-col sm:flex-row justify-between items-end mb-6 gap-4">
                <div className="w-full sm:w-auto flex gap-2">
                  <select 
                      value={filterTheme}
                      onChange={(e) => setFilterTheme(e.target.value as VideoTheme | 'All')}
                      className="appearance-none pl-4 pr-8 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 outline-none focus:border-indigo-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <option value="All">Todos Temas</option>
                      <option value="Legs">Pernas</option>
                      <option value="Glutes">Glúteos</option>
                      <option value="Abs">Abdominais</option>
                      <option value="HIIT">HIIT</option>
                  </select>
                  <select 
                      value={filterStatus}
                      onChange={(e) => setFilterStatus(e.target.value as VideoStatus | 'All')}
                      className="appearance-none pl-4 pr-8 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl text-sm font-medium text-zinc-700 dark:text-zinc-300 outline-none focus:border-indigo-500 transition-colors shadow-sm cursor-pointer"
                    >
                      <option value="All">Status</option>
                      <option value="pending">Pendente</option>
                      <option value="producing">Produzindo</option>
                      <option value="published">Publicado</option>
                  </select>
                </div>
                <div className="flex gap-3">
                  <button onClick={handleExport} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-indigo-600 transition-colors">
                    <Download size={14} /> JSON
                  </button>
                  <button onClick={() => window.print()} className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-500 hover:text-indigo-600 transition-colors">
                    <Printer size={14} /> Print
                  </button>
                </div>
              </div>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredVideos.map((video) => (
                  <div 
                    key={video.id} 
                    onClick={() => setSelectedVideo(video)}
                    className="bg-white dark:bg-zinc-900 rounded-xl border border-zinc-200 dark:border-zinc-800 p-5 hover:shadow-lg transition-all cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-2">
                       <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">{video.dayOfWeek}</span>
                       <span className="text-xs bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded text-zinc-500">{video.theme}</span>
                    </div>
                    <div className="mb-2">
                        <VideoTypeBadge type={video.type} condensed />
                    </div>
                    <h3 className="font-bold text-zinc-800 dark:text-zinc-100 mb-4 group-hover:text-indigo-500 transition-colors line-clamp-2">{video.title}</h3>
                    <div className="flex justify-between items-center text-xs text-zinc-500 border-t border-zinc-100 dark:border-zinc-800 pt-3">
                       <span>{video.dateStr}</span>
                       <span className={`px-2 py-0.5 rounded-full ${video.status === 'published' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-500'}`}>{video.status}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

        </div>
      </main>

      {/* Sidebar */}
      <Sidebar isOpen={showSidebar} onClose={() => setShowSidebar(false)} />

      {/* Modals */}
      {selectedVideo && (
        <VideoDetailModal 
          video={selectedVideo} 
          onClose={() => setSelectedVideo(null)}
          onUpdateStatus={handleUpdateStatus}
          onToggleChecklist={handleToggleChecklist}
        />
      )}

      {showAnalytics && (
        <AnalyticsModal onClose={() => setShowAnalytics(false)} />
      )}

    </div>
  );
}

export default App;