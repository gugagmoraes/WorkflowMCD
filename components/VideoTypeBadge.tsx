import React from 'react';
import { VideoType } from '../types';

interface Props {
  type: VideoType;
  condensed?: boolean; 
  className?: string;
}

const VideoTypeBadge: React.FC<Props> = ({ type, condensed = false, className = '' }) => {
  const baseClasses = `inline-flex items-center justify-center rounded-md font-black tracking-widest uppercase ${className}`;
  const sizeClasses = condensed ? 'px-1.5 py-0.5 text-[9px]' : 'px-3 py-1 text-[10px]';

  switch (type) {
    case 'short':
      return (
        <span className={`${baseClasses} ${sizeClasses} bg-pink-500 text-white shadow-sm shadow-pink-500/30 border border-pink-400`}>
          SHORTS
        </span>
      );
    case 'medio':
      return (
        <span className={`${baseClasses} ${sizeClasses} bg-blue-500 text-white shadow-sm shadow-blue-500/30 border border-blue-400`}>
          MÉDIO
        </span>
      );
    case 'longo':
      return (
        <span className={`${baseClasses} ${sizeClasses} bg-amber-500 text-white shadow-sm shadow-amber-500/30 border border-amber-400`}>
          LONGO
        </span>
      );
    default:
      return null;
  }
};

export default VideoTypeBadge;