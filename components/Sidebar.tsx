import React from 'react';
import { X, Award, AlertCircle, TrendingUp, CheckCircle, ExternalLink } from './Icons';

interface Props {
  isOpen: boolean;
  onClose: () => void;
}

const Sidebar: React.FC<Props> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar Content */}
      <aside className={`
        fixed top-0 right-0 h-full w-80 bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 z-50 
        transform transition-transform duration-300 ease-in-out shadow-2xl overflow-y-auto
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="p-6">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">Guia de Referência</h2>
            <button onClick={onClose} className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full">
              <X size={20} />
            </button>
          </div>

          <div className="space-y-8">
            
            {/* Top References */}
            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <Award size={16} /> Vídeos Essenciais
              </h3>
              <div className="space-y-4">
                <div className="p-3 rounded-lg bg-yellow-50 dark:bg-yellow-900/10 border border-yellow-200 dark:border-yellow-800">
                  <div className="flex text-yellow-500 mb-1 text-xs">★★★★★</div>
                  <p className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">ID: tVQDe1YxihE</p>
                  <p className="text-xs text-slate-500 mb-2">1.5M views • CTR 12.01%</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic mb-2">Estude: Hook inicial + Energia + Thumbnail</p>
                  <a href="#" className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                    YouTube Studio <ExternalLink size={10} />
                  </a>
                </div>

                <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
                  <div className="flex text-yellow-500 mb-1 text-xs">★★★★★</div>
                  <p className="font-bold text-sm text-slate-800 dark:text-slate-200 mb-1">ID: oAh1MT_z4rQ</p>
                  <p className="text-xs text-slate-500 mb-2">1M views • 44.9% retenção</p>
                  <p className="text-xs text-slate-600 dark:text-slate-400 italic mb-2">Estude: Retenção + Tom de voz</p>
                  <a href="#" className="text-xs text-blue-500 hover:underline flex items-center gap-1">
                    YouTube Studio <ExternalLink size={10} />
                  </a>
                </div>
              </div>
            </section>

            {/* Checklist */}
            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <CheckCircle size={16} /> Checklist Diário
              </h3>
              <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span> Hook inicial (30s)
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span> Thumbnail contrastante
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span> Título com números
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-500 mt-1">✓</span> Energia ALTA
                </li>
              </ul>
            </section>

            {/* Quick Tips */}
            <section>
              <h3 className="text-sm font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2">
                <AlertCircle size={16} /> Regras de Ouro
              </h3>
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm space-y-3 text-slate-700 dark:text-slate-300">
                <p>• CTR {"<"} 8% em 48h? <br/><span className="font-bold">→ Troque thumbnail!</span></p>
                <p>• 80% do sucesso está nos primeiros 30 segundos.</p>
                <p>• Responda 20-30 comentários na primeira hora.</p>
                <p className="font-bold italic">"Consistência &gt; Perfeição"</p>
              </div>
            </section>

          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;