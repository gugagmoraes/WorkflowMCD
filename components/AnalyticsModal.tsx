import React from 'react';
import { X, TrendingUp, Award, BarChart2, Video } from './Icons';

interface Props {
  onClose: () => void;
}

const AnalyticsModal: React.FC<Props> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in zoom-in duration-200">
      <div className="bg-white dark:bg-slate-900 w-full max-w-4xl max-h-[90vh] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        <div className="p-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50 dark:bg-slate-800/50">
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <BarChart2 className="text-blue-500" /> Análise Completa
            </h2>
            <p className="text-slate-500 dark:text-slate-400 text-sm">Base dos 365 dias anteriores</p>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-full transition-colors">
            <X size={24} />
          </button>
        </div>

        <div className="overflow-y-auto p-8 custom-scrollbar">
          
          {/* Top Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-lg shadow-blue-500/20">
              <p className="text-blue-100 text-xs font-medium uppercase mb-1">Visualizações</p>
              <p className="text-3xl font-bold">23M</p>
              <p className="text-blue-100 text-xs mt-1">Total anual</p>
            </div>
            <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl p-4 text-white shadow-lg shadow-purple-500/20">
              <p className="text-purple-100 text-xs font-medium uppercase mb-1">Inscritos Ganhos</p>
              <p className="text-3xl font-bold">122k</p>
              <p className="text-purple-100 text-xs mt-1">+10.2k/mês média</p>
            </div>
            <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white shadow-lg shadow-green-500/20">
              <p className="text-green-100 text-xs font-medium uppercase mb-1">Receita</p>
              <p className="text-3xl font-bold">R$ 122k</p>
              <p className="text-green-100 text-xs mt-1">Estimado</p>
            </div>
            <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl p-4 text-white shadow-lg shadow-orange-500/20">
              <p className="text-orange-100 text-xs font-medium uppercase mb-1">Taxa de Conversão</p>
              <p className="text-3xl font-bold">52.9</p>
              <p className="text-orange-100 text-xs mt-1">Inscritos / 10k views</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            
            {/* Best Performers */}
            <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                <Award className="text-yellow-500" /> Maiores Sucessos
              </h3>
              <div className="space-y-3">
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700 relative overflow-hidden">
                  <div className="absolute top-0 right-0 bg-yellow-400 text-yellow-900 text-[10px] font-bold px-2 py-0.5 rounded-bl-lg">TOP 1</div>
                  <p className="font-bold text-slate-900 dark:text-white">ID: tVQDe1YxihE</p>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">Como Perder Barriga e Ganhar Pernas...</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">1.5M views</span>
                  </div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-xl border border-slate-100 dark:border-slate-700">
                  <p className="font-bold text-slate-900 dark:text-white">ID: 45BYCOv9GRs</p>
                  <div className="flex justify-between items-end mt-2">
                    <span className="text-sm text-slate-600 dark:text-slate-400">9 Minutos Glúteos Grandes</span>
                    <span className="font-bold text-blue-600 dark:text-blue-400">1.1M views</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Conversions */}
            <section className="space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                <TrendingUp className="text-green-500" /> Melhores Conversões
              </h3>
              <ul className="space-y-3">
                <li className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-100 dark:border-blue-800">
                  <span className="font-medium text-slate-700 dark:text-blue-100">Tema: Pernas</span>
                  <span className="font-bold text-blue-600 dark:text-blue-300">32.65 / 10k</span>
                </li>
                <li className="flex items-center justify-between p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg border border-purple-100 dark:border-purple-800">
                  <span className="font-medium text-slate-700 dark:text-purple-100">Recorde ID: CeEEU2N8xFk</span>
                  <span className="font-bold text-purple-600 dark:text-purple-300">128.26 / 10k</span>
                </li>
                <li className="flex items-center justify-between p-3 bg-green-50 dark:bg-green-900/20 rounded-lg border border-green-100 dark:border-green-800">
                  <span className="font-medium text-slate-700 dark:text-green-100">Melhor CTR (Thumbnail)</span>
                  <span className="font-bold text-green-600 dark:text-green-300">14.24%</span>
                </li>
              </ul>
            </section>

            {/* Strategy */}
            <section className="md:col-span-2 space-y-4">
              <h3 className="text-lg font-bold flex items-center gap-2 text-slate-800 dark:text-white">
                <Video className="text-red-500" /> Estratégia de Janeiro
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">52%</div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Foco em Glúteos</div>
                 </div>
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">24%</div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Foco em Pernas</div>
                 </div>
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">15k+</div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Meta Inscritos</div>
                 </div>
                 <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-center">
                    <div className="text-2xl font-bold text-slate-800 dark:text-white mb-1">3</div>
                    <div className="text-xs text-slate-500 uppercase font-bold">Vídeos Virais Potenciais</div>
                 </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsModal;