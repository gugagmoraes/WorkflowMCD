import React from 'react';
import { VideoData } from '../types';
import { getDayColor, getDaysInMonth, getFirstDayOfMonth, MONTH_NAMES } from '../utils';
import { ChevronLeft, ChevronRight, Plus, CheckCircle } from './Icons';
import VideoTypeBadge from './VideoTypeBadge';

interface Props {
  videos: VideoData[];
  currentDate: Date;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onVideoClick: (video: VideoData) => void;
}

const CalendarGrid: React.FC<Props> = ({ videos, currentDate, onPrevMonth, onNextMonth, onVideoClick }) => {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  
  const daysInMonth = getDaysInMonth(year, month);
  const firstDay = getFirstDayOfMonth(year, month);
  
  const blanks = Array(firstDay).fill(null);
  const days = Array.from({ length: daysInMonth }, (_, i) => i + 1);

  const getVideosForDay = (day: number) => {
    const dayStr = day.toString().padStart(2, '0');
    const monthStr = (month + 1).toString().padStart(2, '0');
    const dateMatch = `${dayStr}/${monthStr}`;
    return videos.filter(v => v.dateStr === dateMatch);
  };

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-sm overflow-hidden flex flex-col h-full animate-fade-in">
      
      {/* Calendar Header with Strategy Legend */}
      <div className="flex flex-col md:flex-row justify-between items-center p-6 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50 gap-4">
        <div className="flex items-center gap-4">
            <h2 className="text-2xl font-bold text-zinc-900 dark:text-white capitalize flex items-center gap-2">
            <span className="text-indigo-500">{MONTH_NAMES[month]}</span> {year}
            </h2>
            <div className="flex gap-2">
            <button onClick={onPrevMonth} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                <ChevronLeft size={20} />
            </button>
            <button onClick={onNextMonth} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-lg transition-colors">
                <ChevronRight size={20} />
            </button>
            </div>
        </div>
        
        {/* Strategy Legend - Updated to match new Badges */}
        <div className="flex flex-wrap justify-center gap-3 bg-white dark:bg-zinc-800 px-4 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 shadow-sm">
            <div className="flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-pink-500"></span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 dark:text-zinc-300">Shorts (3x)</span>
            </div>
            <div className="w-px h-3 bg-zinc-300 dark:bg-zinc-600 hidden sm:block"></div>
            <div className="flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 dark:text-zinc-300">Médio (3x)</span>
            </div>
            <div className="w-px h-3 bg-zinc-300 dark:bg-zinc-600 hidden sm:block"></div>
            <div className="flex items-center gap-2">
                 <span className="w-2 h-2 rounded-full bg-amber-500"></span>
                 <span className="text-[10px] font-black uppercase tracking-widest text-zinc-600 dark:text-zinc-300">Longo (1x)</span>
            </div>
        </div>
      </div>

      <div className="grid grid-cols-7 border-b border-zinc-200 dark:border-zinc-800 bg-zinc-50/50 dark:bg-zinc-900/30">
        {['DOM', 'SEG', 'TER', 'QUA', 'QUI', 'SEX', 'SÁB'].map((day) => (
          <div key={day} className="py-3 text-center text-[10px] font-bold text-zinc-400 tracking-widest uppercase">
            {day}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 flex-grow auto-rows-fr bg-zinc-100 dark:bg-zinc-950 gap-px border-b border-zinc-200 dark:border-zinc-800">
        {blanks.map((_, i) => (
          <div key={`blank-${i}`} className="bg-zinc-50/30 dark:bg-zinc-900/30 min-h-[140px]"></div>
        ))}

        {days.map((day) => {
          const dayVideos = getVideosForDay(day);
          const isToday = new Date().getDate() === day && new Date().getMonth() === month && new Date().getFullYear() === year;

          return (
            <div 
              key={day} 
              className={`
                relative bg-white dark:bg-zinc-900 min-h-[140px] p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 transition-colors group
                ${isToday ? 'bg-indigo-50/30 dark:bg-indigo-900/10' : ''}
              `}
            >
              <div className="flex justify-between items-start mb-2">
                <span 
                  className={`
                    text-sm font-bold w-7 h-7 flex items-center justify-center rounded-full
                    ${isToday ? 'bg-indigo-600 text-white shadow-md shadow-indigo-500/30' : 'text-zinc-500 dark:text-zinc-400'}
                  `}
                >
                  {day}
                </span>
                {dayVideos.length === 0 && (
                   <button className="opacity-0 group-hover:opacity-100 text-zinc-300 hover:text-indigo-500 transition-opacity">
                     <Plus size={16} />
                   </button>
                )}
              </div>

              <div className="space-y-2">
                {dayVideos.map((video) => {
                  const dayColor = getDayColor(video.dayOfWeek);
                  const isDone = video.status === 'edited' || video.status === 'published';
                  
                  return (
                    <button
                      key={video.id}
                      onClick={() => onVideoClick(video)}
                      className={`
                        w-full text-left group/card relative overflow-hidden rounded-lg border 
                        ${isDone 
                            ? 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-800' 
                            : 'bg-white dark:bg-zinc-800 border-zinc-100 dark:border-zinc-800'
                        } 
                        shadow-sm hover:shadow-md transition-all p-2
                      `}
                    >
                      <div className="absolute left-0 top-0 bottom-0 w-1" style={{ backgroundColor: dayColor }}></div>
                      <div className="pl-2">
                         <div className="flex justify-between items-start mb-1.5">
                            <VideoTypeBadge type={video.type} condensed />
                            {isDone && (
                                <CheckCircle size={14} className="text-emerald-500 fill-emerald-100 dark:fill-emerald-900" />
                            )}
                         </div>
                         <p className={`text-xs font-bold line-clamp-2 leading-tight mb-1 group-hover/card:text-indigo-600 dark:group-hover/card:text-indigo-400 ${isDone ? 'text-emerald-900 dark:text-emerald-100' : 'text-zinc-700 dark:text-zinc-200'}`}>
                           {video.title}
                         </p>
                         <div className="flex items-center gap-1 text-[9px] font-medium text-zinc-400 uppercase tracking-wide">
                            {video.production.publishTime}
                         </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;