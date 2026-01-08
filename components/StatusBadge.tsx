import React from 'react';
import { VideoStatus } from '../types';
import { CheckCircle, Circle, Clock, CheckSquare } from './Icons';

interface Props {
  status: VideoStatus;
}

const StatusBadge: React.FC<Props> = ({ status }) => {
  switch (status) {
    case 'published':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-emerald-100/50 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30">
          <CheckCircle size={10} /> Publicado
        </span>
      );
    case 'edited':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-lime-100/50 text-lime-700 dark:bg-lime-500/20 dark:text-lime-300 border border-lime-200 dark:border-lime-500/30">
          <CheckSquare size={10} /> Editado
        </span>
      );
    case 'producing':
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-amber-100/50 text-amber-700 dark:bg-amber-500/20 dark:text-amber-300 border border-amber-200 dark:border-amber-500/30">
          <Clock size={10} /> Produzindo
        </span>
      );
    default:
      return (
        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-zinc-100 text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-700">
          <Circle size={10} /> Pendente
        </span>
      );
  }
};

export default StatusBadge;