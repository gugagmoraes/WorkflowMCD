import { VideoTheme } from './types';

export const getDayColor = (dayOfWeek: string) => {
  const normalizedDay = dayOfWeek.toUpperCase().trim();
  
  const colors: Record<string, string> = {
    'SEGUNDA': '#FF6B9D',    // Rosa
    'TERÇA': '#4A90FF',      // Azul
    'QUARTA': '#9B59B6',     // Roxo
    'QUINTA': '#2ECC71',     // Verde
    'SEXTA': '#F39C12',      // Laranja
    'SÁBADO': '#E74C3C',     // Vermelho
    'DOMINGO': '#95A5A6'     // Cinza
  };

  return colors[normalizedDay] || '#9CA3AF'; // Default gray
};

export const getThemeColors = (theme: VideoTheme) => {
  switch (theme) {
    case 'Legs':
      return { gradient: 'from-cyan-500 to-blue-600', icon: 'text-blue-500', bg: 'bg-blue-100 dark:bg-blue-900/30', border: 'border-blue-200 dark:border-blue-800' };
    case 'Glutes':
      return { gradient: 'from-violet-500 to-fuchsia-600', icon: 'text-fuchsia-500', bg: 'bg-fuchsia-100 dark:bg-fuchsia-900/30', border: 'border-fuchsia-200 dark:border-fuchsia-800' };
    case 'Abs':
      return { gradient: 'from-emerald-400 to-teal-600', icon: 'text-teal-500', bg: 'bg-teal-100 dark:bg-teal-900/30', border: 'border-teal-200 dark:border-teal-800' };
    case 'HIIT':
      return { gradient: 'from-orange-500 to-rose-600', icon: 'text-rose-500', bg: 'bg-rose-100 dark:bg-rose-900/30', border: 'border-rose-200 dark:border-rose-800' };
    case 'Morning':
        return { gradient: 'from-yellow-400 to-orange-500', icon: 'text-amber-500', bg: 'bg-amber-100 dark:bg-amber-900/30', border: 'border-amber-200 dark:border-amber-800' };
    default:
      return { gradient: 'from-zinc-500 to-zinc-600', icon: 'text-zinc-500', bg: 'bg-zinc-100 dark:bg-zinc-800', border: 'border-zinc-200 dark:border-zinc-700' };
  }
};

// Date Helpers for Calendar
export const getDaysInMonth = (year: number, month: number) => {
  return new Date(year, month + 1, 0).getDate();
};

export const getFirstDayOfMonth = (year: number, month: number) => {
  return new Date(year, month, 1).getDay(); // 0 = Sunday
};

export const MONTH_NAMES = [
  'Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho',
  'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro'
];
