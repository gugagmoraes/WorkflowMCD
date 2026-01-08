import React from 'react';
import { VideoData, VideoStatus, ReferenceVideo } from '../types';
import { X, Calendar, Clock, Copy, ExternalLink, List, CheckCircle, Timer, LinkIcon, CheckSquare, Info, Video } from './Icons';
import StatusBadge from './StatusBadge';
import VideoTypeBadge from './VideoTypeBadge';
import { getDayColor } from '../utils';

interface Props {
  video: VideoData;
  onClose: () => void;
  onUpdateStatus: (id: string, status: VideoStatus) => void;
  onToggleChecklist: (videoId: string, itemId: string) => void;
}

const VideoDetailModal: React.FC<Props> = ({ video, onClose, onUpdateStatus, onToggleChecklist }) => {
  const dayColor = getDayColor(video.dayOfWeek);
  
  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const copyThreeIDs = () => {
    const refs = video.references;
    const text = `Hook: ${refs.hook?.id || 'N/A'} | Thumbnail: ${refs.thumbnail?.id || 'N/A'} | Retenção: ${refs.retention?.id || 'N/A'}`;
    copyToClipboard(text);
  };

  const openAllLinks = () => {
    if (video.references.hook?.link) window.open(video.references.hook.link, '_blank');
    if (video.references.thumbnail?.link) window.open(video.references.thumbnail.link, '_blank');
    if (video.references.retention?.link) window.open(video.references.retention.link, '_blank');
  };

  const renderReferenceCard = (title: string, ref?: ReferenceVideo, typeLabel?: string) => {
    if (!ref) return null;
    return (
      <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors group">
        <div className="flex justify-between items-start mb-3">
           <h4 className="text-sm font-bold uppercase tracking-wide text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
             <CheckCircle size={14} className="text-emerald-500" /> {title}
           </h4>
        </div>
        
        <div className="pl-5 border-l-2 border-zinc-100 dark:border-zinc-800 space-y-2">
           <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
             <span className="bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded">📌 ID: {ref.id}</span>
             <span className="text-zinc-300">|</span>
             <span className="font-bold text-indigo-500">{ref.metric}</span>
           </div>
           
           <p className="font-bold text-sm text-zinc-900 dark:text-white leading-tight">
             "{ref.title}"
           </p>
           
           <a 
            href={ref.link} 
            target="_blank" 
            rel="noopener noreferrer" 
            className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 hover:underline"
           >
            🔗 Ver no Studio
           </a>
           
           <div className="bg-yellow-50 dark:bg-yellow-900/10 p-2.5 rounded-lg text-xs text-zinc-700 dark:text-zinc-300 mt-2">
             <span className="font-bold">💡 Estudar:</span> {ref.studyTip}
           </div>
        </div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-zinc-950/70 backdrop-blur-sm animate-in fade-in duration-200 overflow-y-auto">
      <div 
        className="bg-white dark:bg-zinc-950 w-full max-w-5xl rounded-2xl shadow-2xl flex flex-col overflow-hidden border-t-8 my-auto min-h-[80vh]"
        style={{ borderColor: dayColor }}
      >
        
        {/* HEADER SECTION */}
        <div className="p-6 border-b border-zinc-100 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/50">
          <div className="flex flex-col md:flex-row justify-between items-start gap-4">
            <div className="flex-grow space-y-3">
               <div className="flex items-center gap-3">
                 <span 
                   className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded text-white shadow-sm"
                   style={{ backgroundColor: dayColor }}
                 >
                   📅 {video.dateStr} ({video.dayOfWeek})
                 </span>
                 <VideoTypeBadge type={video.type} />
                 <StatusBadge status={video.status} />
               </div>
               
               <div>
                  <h2 className="text-xl md:text-3xl font-bold text-zinc-900 dark:text-white leading-tight mb-1">
                    {video.title}
                  </h2>
                  <div className="flex flex-wrap gap-4 text-xs font-medium text-zinc-500 mt-2">
                    <span className="flex items-center gap-1.5"><Clock size={14} className="text-indigo-500" /> Publica em: <span className="text-zinc-800 dark:text-zinc-200 font-bold">{video.production.publishTime}</span></span>
                    <span className="flex items-center gap-1.5"><Timer size={14} className="text-indigo-500" /> Tempo Estimado: <span className="text-zinc-800 dark:text-zinc-200 font-bold">{video.estimatedTime}</span></span>
                  </div>
               </div>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-zinc-200 dark:hover:bg-zinc-800 rounded-full transition-colors text-zinc-500">
              <X size={24} />
            </button>
          </div>
        </div>

        {/* CONTENT GRID */}
        <div className="p-6 overflow-y-auto custom-scrollbar bg-white dark:bg-zinc-950 flex-grow">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            
            {/* LEFT COLUMN: Routine & Checklist (4 cols) */}
            <div className="lg:col-span-4 space-y-8 flex flex-col">
              
              {/* Daily Routine Card */}
              <section className="bg-zinc-50 dark:bg-zinc-900/80 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm flex flex-col h-full">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200 mb-5 pb-3 border-b border-zinc-200 dark:border-zinc-700">
                  <Clock size={16} className="text-indigo-500" /> Minha Rotina Hoje
                </h3>
                <div className="space-y-4 flex-grow">
                  {video.tasks && video.tasks.length > 0 ? video.tasks.map((task, idx) => (
                    <label key={idx} className="flex items-start gap-3 text-sm text-zinc-600 dark:text-zinc-400 group cursor-pointer">
                      <input type="checkbox" className="mt-1 rounded border-zinc-300 text-indigo-600 focus:ring-indigo-500" />
                      <span className="group-hover:text-zinc-900 dark:group-hover:text-zinc-200 transition-colors leading-relaxed">{task}</span>
                    </label>
                  )) : (
                    <p className="text-xs text-zinc-400 italic">Nenhuma tarefa específica definida.</p>
                  )}
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-200 dark:border-zinc-700">
                   <p className="text-xs font-bold uppercase tracking-widest text-zinc-500 mb-1">Tempo Total Estimado</p>
                   <p className="text-xl font-bold text-zinc-900 dark:text-white">{video.estimatedTime}</p>
                </div>
              </section>

              {/* Checklist Card */}
              <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-xl p-5 shadow-sm">
                <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200 mb-5 pb-3 border-b border-zinc-100 dark:border-zinc-800">
                  <CheckCircle size={16} className="text-emerald-500" /> Checklist Produção
                </h3>
                <div className="space-y-1">
                  {video.checklist.map((item) => (
                    <label key={item.id} className="flex items-start gap-3 p-2 hover:bg-zinc-50 dark:hover:bg-zinc-800/50 rounded-lg cursor-pointer group transition-colors">
                      <div className="relative flex items-center mt-0.5">
                        <input 
                          type="checkbox" 
                          checked={item.checked}
                          onChange={() => onToggleChecklist(video.id, item.id)}
                          className="peer appearance-none w-4 h-4 border-2 border-zinc-300 dark:border-zinc-600 rounded checked:bg-emerald-500 checked:border-emerald-500 transition-all"
                        />
                        <CheckCircle size={10} className="absolute top-0.5 left-0.5 text-white opacity-0 peer-checked:opacity-100 pointer-events-none" />
                      </div>
                      <span className={`text-sm transition-all ${item.checked ? 'text-zinc-400 line-through' : 'text-zinc-700 dark:text-zinc-300'}`}>
                        {item.label}
                      </span>
                    </label>
                  ))}
                </div>
              </section>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-3">
                <button 
                  onClick={() => onUpdateStatus(video.id, 'edited')}
                  className={`col-span-1 py-3 px-2 rounded-xl text-[10px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-all shadow-sm
                    ${video.status === 'edited' 
                      ? 'bg-emerald-500 text-white shadow-emerald-500/30' 
                      : 'bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 hover:bg-emerald-100'
                    }`}
                >
                  <CheckSquare size={14} /> {video.status === 'edited' ? 'Editado!' : 'Marcar Editado'}
                </button>
                <button className="col-span-1 py-3 px-2 bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700 rounded-xl text-[10px] font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-colors border border-zinc-200 dark:border-zinc-700">
                  <Timer size={14} /> Iniciar Timer
                </button>
              </div>

            </div>

            {/* RIGHT COLUMN: References (8 cols) */}
            <div className="lg:col-span-8">
              <section className="h-full flex flex-col">
                <div className="flex justify-between items-center mb-6">
                  <h3 className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-zinc-800 dark:text-zinc-200">
                    <Video size={16} className="text-indigo-500" /> Inspiração para este vídeo
                  </h3>
                  <div className="flex gap-2">
                    <button 
                      onClick={copyThreeIDs}
                      className="px-4 py-2 bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 hover:border-indigo-500 text-zinc-600 dark:text-zinc-300 rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-sm"
                    >
                      <Copy size={14} /> Copiar 3 IDs
                    </button>
                    <button 
                      onClick={openAllLinks}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20"
                    >
                      <LinkIcon size={14} /> Abrir Todos
                    </button>
                  </div>
                </div>

                <div className="grid gap-5">
                  {/* Hook */}
                  {renderReferenceCard("MELHOR HOOK (Primeiros 30s):", video.references.hook)}
                  
                  {/* Thumbnail */}
                  {renderReferenceCard("MELHOR THUMBNAIL (Copie o estilo):", video.references.thumbnail)}
                  
                  {/* Retention */}
                  {renderReferenceCard("MELHOR RETENÇÃO (Veja o que funcionou):", video.references.retention)}
                  
                  {!video.references.hook && !video.references.thumbnail && !video.references.retention && (
                    <div className="p-12 text-center border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-zinc-900/50">
                      <Info size={32} className="mx-auto text-zinc-300 mb-3" />
                      <p className="text-zinc-400 font-medium">Nenhuma referência vinculada a este tema ainda.</p>
                    </div>
                  )}
                </div>

                {/* Additional Metadata Footer */}
                <div className="mt-8 grid grid-cols-2 gap-4">
                   <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-2">Ideia de Thumbnail</span>
                      <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed">{video.production.thumbnailIdea}</p>
                   </div>
                   <div className="bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 p-4 rounded-xl">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400 block mb-2">Tags SEO</span>
                      <div className="flex flex-wrap gap-2">
                        {video.production.tags.map(tag => (
                          <span key={tag} className="px-2 py-1 bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-[10px] text-zinc-600 dark:text-zinc-400">#{tag}</span>
                        ))}
                      </div>
                   </div>
                </div>
              </section>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoDetailModal;