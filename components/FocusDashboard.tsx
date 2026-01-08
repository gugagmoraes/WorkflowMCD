import React from 'react';
import { VideoData } from '../types';
import { Clock, CheckSquare, ChevronRight, PlayCircle, Calendar, Film, Smartphone, MonitorPlay } from 'lucide-react';
import { getDayColor, getThemeColors } from '../utils';
import StatusBadge from './StatusBadge';
import VideoTypeBadge from './VideoTypeBadge';

interface Props {
  videos: VideoData[]; // Expecting videos relevant for "today"
  onVideoClick: (video: VideoData) => void;
  onToggleChecklist: (videoId: string, itemId: string) => void;
}

const FocusDashboard: React.FC<Props> = ({ videos, onVideoClick, onToggleChecklist }) => {
  const activeVideo = videos.find(v => v.status !== 'published') || videos[0];
  const upcomingVideos = videos.filter(v => v.id !== activeVideo?.id);

  if (!activeVideo) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-zinc-400">
        <CheckSquare size={48} className="mb-4 text-zinc-200 dark:text-zinc-800" />
        <h3 className="text-xl font-bold text-zinc-700 dark:text-zinc-300">Sem tarefas pendentes hoje</h3>
        <p className="text-sm">Aproveite seu descanso ou planeje o próximo conteúdo.</p>
      </div>
    );
  }

  const dayColor = getDayColor(activeVideo.dayOfWeek);

  // Parse tasks to try and extract time
  const timelineTasks = activeVideo.tasks.map(task => {
    const timeMatch = task.match(/^(\d{1,2}h(?:-\d{1,2}h)?):?/);
    const time = timeMatch ? timeMatch[1] : '';
    const content = timeMatch ? task.replace(timeMatch[0], '').trim() : task;
    return { time, content, original: task };
  });

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-slide-up">
      
      {/* LEFT COL: The Daily Flow (2/3 width) */}
      <div className="lg:col-span-2 space-y-6">
        
        {/* Hero Card: Current Focus */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 left-0 w-2 h-full" style={{ backgroundColor: dayColor }}></div>
          <div className="p-8">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
               <div className="flex items-center gap-3">
                 <VideoTypeBadge type={activeVideo.type} />
                 <StatusBadge status={activeVideo.status} />
               </div>
               
               <div className="text-xs font-bold text-zinc-400 uppercase tracking-widest bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">
                  ESTRATÉGIA 3-3-1
               </div>
            </div>
            
            <h1 className="text-2xl md:text-3xl font-extrabold text-zinc-900 dark:text-white leading-tight mb-4">
              {activeVideo.title}
            </h1>
            
            <div className="flex flex-wrap gap-6 text-sm text-zinc-500 mb-8">
               <div className="flex items-center gap-2">
                 <div className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"><Calendar size={14} /></div>
                 <span>Publica: <strong className="text-zinc-800 dark:text-zinc-200">{activeVideo.production.publishTime}</strong></span>
               </div>
               <div className="flex items-center gap-2">
                 <div className="p-1.5 bg-zinc-100 dark:bg-zinc-800 rounded-lg"><Clock size={14} /></div>
                 <span>Estimado: <strong className="text-zinc-800 dark:text-zinc-200">{activeVideo.estimatedTime}</strong></span>
               </div>
            </div>

            <button 
              onClick={() => onVideoClick(activeVideo)}
              className="w-full sm:w-auto px-6 py-3 bg-zinc-900 dark:bg-white text-white dark:text-zinc-900 font-bold rounded-xl hover:bg-zinc-800 dark:hover:bg-zinc-200 transition-colors flex items-center justify-center gap-2"
            >
              Abrir Detalhes do Projeto <ChevronRight size={16} />
            </button>
          </div>
        </div>

        {/* Timeline Visualization */}
        <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-8 shadow-sm">
           <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-6 flex items-center gap-2">
             <Clock className="text-indigo-500" /> Linha do Tempo: {activeVideo.dayOfWeek}
           </h3>
           
           <div className="relative border-l-2 border-zinc-100 dark:border-zinc-800 ml-3 space-y-8 pl-8 py-2">
             {timelineTasks.map((item, idx) => (
               <div key={idx} className="relative group">
                 <div className="absolute -left-[39px] top-1 w-5 h-5 rounded-full border-4 border-white dark:border-zinc-900 bg-indigo-500 shadow-sm group-hover:scale-125 transition-transform"></div>
                 
                 <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-4">
                   {item.time && (
                     <span className="text-xs font-bold font-mono text-indigo-500 bg-indigo-50 dark:bg-indigo-900/20 px-2 py-1 rounded min-w-[70px] text-center">
                       {item.time}
                     </span>
                   )}
                   <p className="text-base text-zinc-700 dark:text-zinc-300 font-medium leading-relaxed">
                     {item.content}
                   </p>
                 </div>
               </div>
             ))}
           </div>
        </div>

      </div>

      {/* RIGHT COL: Quick Checklist & Next Up (1/3 width) */}
      <div className="space-y-6">
        
        {/* Quick Checklist Widget */}
        <div className="bg-zinc-50 dark:bg-zinc-900/50 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
           <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4 flex items-center justify-between">
             <span>Checklist Rápido</span>
             <span className="text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full">
               {activeVideo.checklist.filter(i => i.checked).length}/{activeVideo.checklist.length}
             </span>
           </h3>
           <div className="space-y-3">
              {activeVideo.checklist.slice(0, 5).map((item) => (
                <label key={item.id} className="flex items-start gap-3 p-2 bg-white dark:bg-zinc-800 rounded-lg cursor-pointer hover:shadow-sm transition-all border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700">
                  <input 
                    type="checkbox" 
                    checked={item.checked}
                    onChange={() => onToggleChecklist(activeVideo.id, item.id)}
                    className="mt-0.5 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500"
                  />
                  <span className={`text-sm ${item.checked ? 'text-zinc-400 line-through' : 'text-zinc-700 dark:text-zinc-300'}`}>
                    {item.label}
                  </span>
                </label>
              ))}
           </div>
        </div>

        {/* Next Up List */}
        {upcomingVideos.length > 0 && (
          <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 p-6">
            <h3 className="text-sm font-bold uppercase tracking-widest text-zinc-500 mb-4">Também Hoje</h3>
            <div className="space-y-3">
              {upcomingVideos.map(video => (
                <div 
                  key={video.id} 
                  onClick={() => onVideoClick(video)}
                  className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/50 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer transition-colors border border-transparent hover:border-zinc-200 dark:hover:border-zinc-700"
                >
                  <div className="flex justify-between items-center mb-1">
                    <VideoTypeBadge type={video.type} condensed />
                    <span className="text-[10px] font-bold text-zinc-400">{video.production.publishTime}</span>
                  </div>
                  <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 line-clamp-2 mt-1">
                    {video.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default FocusDashboard;