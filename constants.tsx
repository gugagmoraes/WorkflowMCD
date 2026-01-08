import { VideoData, VideoReferences, VideoTheme, VideoType } from './types';

// --- HELPER FUNCTIONS ---

const createChecklist = (idPrefix: string, type: 'short' | 'medio' | 'longo') => {
  const basic = [
    { id: `${idPrefix}-1`, label: 'Roteiro/Estrutura definido', checked: false },
    { id: `${idPrefix}-2`, label: 'Gravação concluída', checked: false },
    { id: `${idPrefix}-3`, label: 'Edição (Cortes)', checked: false },
  ];

  if (type === 'short') {
    return [
      ...basic,
      { id: `${idPrefix}-4`, label: 'Legendas dinâmicas', checked: false },
      { id: `${idPrefix}-5`, label: 'Música viral selecionada', checked: false },
      { id: `${idPrefix}-6`, label: 'Título chamativo (Caps)', checked: false },
      { id: `${idPrefix}-7`, label: 'Agendado no YouTube Shorts', checked: false },
    ];
  }

  return [
    ...basic,
    { id: `${idPrefix}-4`, label: 'B-Rolls e Stock Footage', checked: false },
    { id: `${idPrefix}-5`, label: 'Design de Som e Música', checked: false },
    { id: `${idPrefix}-6`, label: 'Correção de Cor', checked: false },
    { id: `${idPrefix}-7`, label: 'Thumbnail (CTR Foco)', checked: false },
    { id: `${idPrefix}-8`, label: 'SEO (Título, Desc, Tags)', checked: false },
    { id: `${idPrefix}-9`, label: 'Cards e Tela Final', checked: false },
    { id: `${idPrefix}-10`, label: 'Agendado', checked: false },
  ];
};

const getThemeType = (category: string): VideoTheme => {
  const map: Record<string, VideoTheme> = {
    'Abdômen/Barriga': 'Abs',
    'Abdominais em Pé': 'Abs',
    'Cintura/Pneuzinhos': 'Abs',
    'Glúteos': 'Glutes',
    'Pernas Grossas': 'Legs',
    'Pernas Geral': 'Legs',
    'Celulite/Flacidez': 'Legs',
    'HIIT/Cardio': 'HIIT',
    'Corpo Todo': 'Body',
    'Treino Matinal': 'Morning'
  };
  return map[category] || 'Body';
};

const REF_DB: Record<string, VideoReferences> = {
  "Abdômen/Barriga": {
    hook: { id: "sztzJfaX3Ew", metric: "174.1/10k", title: "Energia matinal explosiva", link: "https://studio.youtube.com/video/sztzJfaX3Ew/analytics", studyTip: "Energia matinal explosiva" },
    thumbnail: { id: "OPGQvJfc4rg", metric: "CTR 13.08%", title: "Texto 'INFALÍVEIS' grande", link: "https://studio.youtube.com/video/OPGQvJfc4rg/analytics", studyTip: "Texto 'INFALÍVEIS' grande" },
    retention: { id: "dF7h0wpueyM", metric: "131.7%", title: "'3X' no título = reassistem", link: "https://studio.youtube.com/video/dF7h0wpueyM/analytics", studyTip: "'3X' no título = reassistem" }
  },
  "Glúteos": {
    hook: { id: "Kasgb2vCF3k", metric: "152.0/10k", title: "2 objetivos juntos funciona", link: "https://studio.youtube.com/video/Kasgb2vCF3k/analytics", studyTip: "2 objetivos juntos funciona" },
    thumbnail: { id: "P0DbKoHS-2A", metric: "CTR 12.75%", title: "Ângulo lateral + texto grande", link: "https://studio.youtube.com/video/P0DbKoHS-2A/analytics", studyTip: "Ângulo lateral + texto grande" },
    retention: { id: "j5T8A0FeYuk", metric: "82.0%", title: "Estrutura e ritmo perfeitos", link: "https://studio.youtube.com/video/j5T8A0FeYuk/analytics", studyTip: "Estrutura e ritmo perfeitos" }
  },
  "Pernas Grossas": {
    hook: { id: "CeEEU2N8xFk", metric: "137.1/10k", title: "'PODEROSOS' + promessa clara", link: "https://studio.youtube.com/video/CeEEU2N8xFk/analytics", studyTip: "'PODEROSOS' + promessa clara" },
    thumbnail: { id: "Kw91BMLdpgo", metric: "CTR 9.55%", title: "Prazo '3 SEMANAS' específico", link: "https://studio.youtube.com/video/Kw91BMLdpgo/analytics", studyTip: "Prazo '3 SEMANAS' específico" },
    retention: { id: "Tnpg56c0Gvs", metric: "36.1%", title: "Prazo + número de exercícios", link: "https://studio.youtube.com/video/Tnpg56c0Gvs/analytics", studyTip: "Prazo + número de exercícios" }
  },
  "Pernas Geral": {
    hook: { id: "YSkBxGXsNog", metric: "130.4/10k", title: "'ESCULPIR' + prazo funciona", link: "https://studio.youtube.com/video/YSkBxGXsNog/analytics", studyTip: "'ESCULPIR' + prazo funciona" },
    thumbnail: { id: "gGRDiNbSyCM", metric: "CTR 12.59%", title: "'ANTES' + seta apontando", link: "https://studio.youtube.com/video/gGRDiNbSyCM/analytics", studyTip: "'ANTES' + seta apontando" },
    retention: { id: "LU9BxS64yZI", metric: "81.6%", title: "Tom 'segredo revelado'", link: "https://studio.youtube.com/video/LU9BxS64yZI/analytics", studyTip: "Tom 'segredo revelado'" }
  },
  "Celulite/Flacidez": {
    hook: { id: "rmJSCMdFpJM", metric: "41.3/10k", title: "Problema + solução diária", link: "https://studio.youtube.com/video/rmJSCMdFpJM/analytics", studyTip: "Problema + solução diária" },
    thumbnail: { id: "rmJSCMdFpJM", metric: "CTR 11.30%", title: "'ELIMINE' grande", link: "https://studio.youtube.com/video/rmJSCMdFpJM/analytics", studyTip: "'ELIMINE' grande" },
    retention: { id: "HfNsL69nOqc", metric: "94.2%", title: "3 problemas = reassistem", link: "https://studio.youtube.com/video/HfNsL69nOqc/analytics", studyTip: "3 problemas = reassistem" }
  },
  "Cintura/Pneuzinhos": {
    hook: { id: "84AsEl6flbg", metric: "76.5/10k", title: "'FÁCEIS' + 2 objetivos", link: "https://studio.youtube.com/video/84AsEl6flbg/analytics", studyTip: "'FÁCEIS' + 2 objetivos" },
    thumbnail: { id: "3nvjRDJeQjU", metric: "CTR 11.81%", title: "'DERRETER' + tempo específico", link: "https://studio.youtube.com/video/3nvjRDJeQjU/analytics", studyTip: "'DERRETER' + tempo específico" },
    retention: { id: "aQB5mGjiBco", metric: "93.2%", title: "'3X' prende até o fim", link: "https://studio.youtube.com/video/aQB5mGjiBco/analytics", studyTip: "'3X' prende até o fim" }
  },
  "HIIT/Cardio": {
    hook: { id: "tfh9RIMbx4E", metric: "54.8/10k", title: "Energia ALTA desde início", link: "https://studio.youtube.com/video/tfh9RIMbx4E/analytics", studyTip: "Energia ALTA desde início" },
    thumbnail: { id: "tiFd0oI84jQ", metric: "CTR 9.00%", title: "Emoji fogo + cores vibrantes", link: "https://studio.youtube.com/video/tiFd0oI84jQ/analytics", studyTip: "Emoji fogo + cores vibrantes" },
    retention: { id: "tiFd0oI84jQ", metric: "36.4%", title: "Ritmo rápido mantém atenção", link: "https://studio.youtube.com/video/tiFd0oI84jQ/analytics", studyTip: "Ritmo rápido mantém atenção" }
  },
  "Corpo Todo": {
    hook: { id: "bj9wWhF9oxA", metric: "45.6/10k", title: "Tom acolhedor para iniciantes", link: "https://studio.youtube.com/video/bj9wWhF9oxA/analytics", studyTip: "Tom acolhedor para iniciantes" },
    thumbnail: { id: "bj9wWhF9oxA", metric: "CTR 7.66%", title: "'CORPO TODO' + timer grande", link: "https://studio.youtube.com/video/bj9wWhF9oxA/analytics", studyTip: "'CORPO TODO' + timer grande" },
    retention: { id: "mlaiuMf2HIo", metric: "45.5%", title: "Variedade mantém interesse", link: "https://studio.youtube.com/video/mlaiuMf2HIo/analytics", studyTip: "Variedade mantém interesse" }
  },
  "Treino Matinal": {
    hook: { id: "sztzJfaX3Ew", metric: "174.1/10k", title: "Energia matinal EXPLOSIVA", link: "https://studio.youtube.com/video/sztzJfaX3Ew/analytics", studyTip: "Energia matinal EXPLOSIVA" },
    thumbnail: { id: "K289sPUCr80", metric: "CTR 11.57%", title: "'TODA MANHÃ' gigante + ☀️", link: "https://studio.youtube.com/video/K289sPUCr80/analytics", studyTip: "'TODA MANHÃ' gigante + ☀️" },
    retention: { id: "dF7h0wpueyM", metric: "131.7%", title: "'3X' no título = reassistem", link: "https://studio.youtube.com/video/dF7h0wpueyM/analytics", studyTip: "'3X' no título = reassistem" }
  },
  "Abdominais em Pé": {
    hook: { id: "rOmyc40wlpA", metric: "117.8/10k", title: "Prazo '15 DIAS' + 'EM PÉ'", link: "https://studio.youtube.com/video/rOmyc40wlpA/analytics", studyTip: "Prazo '15 DIAS' + 'EM PÉ'" },
    thumbnail: { id: "1Jf95wOZgJc", metric: "CTR 11.94%", title: "2 objetivos + número específico", link: "https://studio.youtube.com/video/1Jf95wOZgJc/analytics", studyTip: "2 objetivos + número específico" },
    retention: { id: "n9nSOMIEK8M", metric: "59.3%", title: "Tempo curto + prazo realista", link: "https://studio.youtube.com/video/n9nSOMIEK8M/analytics", studyTip: "Tempo curto + prazo realista" }
  }
};

const createVideo = (
  dateStr: string,
  dayOfWeek: string,
  fullDate: string,
  categoryTheme: string,
  type: VideoType,
  title: string,
  publishTime: string,
  customTasks?: string[]
): VideoData => {
  const theme = getThemeType(categoryTheme);
  const id = `vid-${fullDate.replace(/-/g, '')}`;
  
  // Default tasks based on type
  let tasks = customTasks || [];
  if (tasks.length === 0) {
    if (type === 'short') {
      tasks = [
        "08h-09h: Gravar conteúdo (energia alta!)",
        "09h-10h: Edição rápida no CapCut",
        "10h-10h30: Legendas + Título",
        "11h: Agendar"
      ];
    } else {
      tasks = [
        "09h-10h: Pesquisa de referências + Roteiro",
        "10h-12h: Gravação completa (com B-Rolls)",
        "14h-17h: Edição + Sound Design",
        "17h-18h: Thumbnail + SEO + Agendamento"
      ];
    }
  }

  return {
    id,
    dateStr,
    dayOfWeek,
    fullDate,
    theme,
    categoryTheme,
    type, // EXPLICIT TYPE
    title,
    estimatedTime: type === 'short' ? '1.5h' : type === 'medio' ? '3h' : '5h',
    status: 'pending',
    tasks,
    references: REF_DB[categoryTheme] || {},
    production: {
      thumbnailIdea: type === 'short' ? 'Frame do vídeo + Texto grande' : 'Alta saturação, rosto expressivo',
      musicStyle: theme === 'HIIT' || theme === 'Morning' ? 'Upbeat / Alta Energia' : 'Focada / Rítmica',
      tags: [categoryTheme.toLowerCase(), 'fitness', 'treino em casa', 'exercício'],
      publishTime
    },
    checklist: createChecklist(id, type)
  };
};

// --- DATA POPULATION ---

export const INITIAL_DATA: VideoData[] = [
  // --- JANEIRO ---
  {
    ...createVideo('08/01', 'QUINTA', '2026-01-08', 'Corpo Todo', 'medio', "Dia de Organização e Preparação do Sistema 🚀", '12h00', [
      "Organizar pastas stock footage",
      "Baixar templates Canva",
      "Configurar presets",
      "Criar 2 Shorts teste"
    ]),
    title: "Dia de Organização e Preparação 🚀"
  },
  createVideo('09/01', 'SEXTA', '2026-01-09', 'Abdômen/Barriga', 'medio', "10 MIN Para Perder Barriga + Glúteos Firmes [Treino Matinal] 🔥", '18h00', [
    "9h-10h Stock footage abdômen+glúteos",
    "10h-12h Editar com timer",
    "14h-15h Música+legendas",
    "15h-16h Thumbnail",
    "16h Agendar"
  ]),

  // SEMANA 1 JAN
  createVideo('14/01', 'TERÇA', '2026-01-14', 'Treino Matinal', 'short', "FAÇA ISSO TODA MANHÃ PARA BARRIGA CHAPADA 3X MAIS RÁPIDO 🔥☀️", '07h00'),
  createVideo('15/01', 'QUARTA', '2026-01-15', 'Glúteos', 'medio', "12 MIN | Glúteos Grandes e Firmes em 14 Dias 🍑", '18h00'),
  createVideo('16/01', 'QUINTA', '2026-01-16', 'Celulite/Flacidez', 'short', "ELIMINE CELULITE Em 7 Dias Com Esses 4 Exercícios 🔥", '07h00'),
  createVideo('17/01', 'SEXTA', '2026-01-17', 'HIIT/Cardio', 'medio', "8 MIN HIIT Para Fechar Semana FORTE! 💪🔥", '18h00'),
  createVideo('18/01', 'SÁBADO', '2026-01-18', 'Glúteos', 'longo', "30 MIN | 300 REPS Para Glúteos e Pernas de Aço 💪🍑🔥", '10h00'),
  createVideo('19/01', 'DOMINGO', '2026-01-19', 'Pernas Geral', 'short', "ANTES De Treinar SEGUNDA, Faça Isso Para 2x Resultado 💪", '07h00'),

  // SEMANA 2 JAN
  createVideo('20/01', 'SEGUNDA', '2026-01-20', 'Corpo Todo', 'medio', "10 MIN Treino Corpo Todo Para Iniciantes 💪✨", '18h00'),
  createVideo('21/01', 'TERÇA', '2026-01-21', 'Treino Matinal', 'short', "TODA MANHÃ Faça Isso = Barriga Negativa Em 10 Dias ☀️🔥", '07h00'),
  createVideo('22/01', 'QUARTA', '2026-01-22', 'Pernas Geral', 'medio', "10 MIN Para Pernas Grossas e Definidas 🦵💪", '18h00'),
  createVideo('23/01', 'QUINTA', '2026-01-23', 'Cintura/Pneuzinhos', 'short', "PNEUZINHOS LATERAIS? Elimine Fazendo Isso Diariamente 🔥", '07h00'),
  createVideo('24/01', 'SEXTA', '2026-01-24', 'HIIT/Cardio', 'medio', "8 MIN Treino Intenso Fim De Semana 🔥💪", '18h00'),
  createVideo('25/01', 'SÁBADO', '2026-01-25', 'Abdominais em Pé', 'longo', "25 MIN | 21 Abdominais Em Pé Para Barriga Chapada 🔥💪", '10h00'),
  createVideo('26/01', 'DOMINGO', '2026-01-26', 'Treino Matinal', 'short', "PREPARE-SE: Última Semana de Janeiro FORTE 💪🔥", '07h00'),

  // SEMANA 3 JAN (inc. start of Feb logic from prompt)
  createVideo('27/01', 'SEGUNDA', '2026-01-27', 'HIIT/Cardio', 'medio', "12 MIN Cardio + Abdômen Para Queimar Gordura 🔥", '18h00'),
  createVideo('28/01', 'TERÇA', '2026-01-28', 'Treino Matinal', 'short', "FAÇA ISSO MANHÃS E Emagreça Dormindo (Funciona!) 💤🔥", '07h00'),
  createVideo('29/01', 'QUARTA', '2026-01-29', 'Glúteos', 'medio', "10 MIN Bumbum dos Sonhos 2.0 🍑✨", '18h00'),
  createVideo('30/01', 'QUINTA', '2026-01-30', 'Celulite/Flacidez', 'short', "FLACIDEZ? Acaba Com Isso Em 14 Dias 💪", '07h00'),
  createVideo('31/01', 'SEXTA', '2026-01-31', 'HIIT/Cardio', 'medio', "8 MIN Desafio Fim De Mês: Você Consegue? 💪🔥", '18h00'),
  createVideo('01/02', 'SÁBADO', '2026-02-01', 'HIIT/Cardio', 'longo', "30 MIN HIIT Completo - Corpo Todo Definido 🔥💪", '10h00'),
  createVideo('02/02', 'DOMINGO', '2026-02-02', 'Treino Matinal', 'short', "FEVEREIRO CHEGOU: Veja O Que Conquistou Em Janeiro! 🎉", '07h00'),

  // --- FEVEREIRO ---
  
  // SEMANA 1 FEB
  createVideo('03/02', 'SEGUNDA', '2026-02-03', 'Corpo Todo', 'medio', "10 MIN Para Começar Fevereiro Arrasando 💪✨", '18h00'),
  createVideo('04/02', 'TERÇA', '2026-02-04', 'Treino Matinal', 'short', "TODA MANHÃ Em FEVEREIRO Faça Isso = Transformação 🔥", '07h00'),
  createVideo('05/02', 'QUARTA', '2026-02-05', 'Glúteos', 'medio', "12 MIN Glúteos De Ferro Em 21 Dias 🍑💪", '18h00'),
  createVideo('06/02', 'QUINTA', '2026-02-06', 'Pernas Geral', 'short', "GORDURA INTERNA COXA? Elimine Assim 🔥", '07h00'),
  createVideo('07/02', 'SEXTA', '2026-02-07', 'HIIT/Cardio', 'medio', "8 MIN Treino Rápido Pós-Trabalho 💪", '18h00'),
  createVideo('08/02', 'SÁBADO', '2026-02-08', 'Corpo Todo', 'longo', "30 MIN | 35 Exercícios Para Corpo Completo 🔥💪", '10h00'),
  createVideo('09/02', 'DOMINGO', '2026-02-09', 'Treino Matinal', 'short', "DIA DA MULHER Chegando: Prepare Seu Corpo! 🌸", '07h00'),

  // SEMANA 2 FEB
  createVideo('10/02', 'SEGUNDA', '2026-02-10', 'Abdômen/Barriga', 'medio', "10 MIN Abdômen Para Barriga Chapada 🔥", '18h00'),
  createVideo('11/02', 'TERÇA', '2026-02-11', 'Treino Matinal', 'short', "MANHÃS DE FEVEREIRO: Ritual Para Barriga Negativa ☀️", '07h00'),
  createVideo('12/02', 'QUARTA', '2026-02-12', 'Glúteos', 'medio', "12 MIN Para Glúteos dos SONHOS 🍑✨", '18h00'),
  createVideo('13/02', 'QUINTA', '2026-02-13', 'Cintura/Pneuzinhos', 'short', "PNEUZINHOS? Nunca Mais Com Esse Exercício 💪", '07h00'),
  createVideo('14/02', 'SEXTA', '2026-02-14', 'HIIT/Cardio', 'medio', "8 MIN DIA DOS NAMORADOS: Treino Especial ❤️🔥", '18h00'),
  createVideo('15/02', 'SÁBADO', '2026-02-15', 'Glúteos', 'longo', "25 MIN | Desafio 200 Agachamentos 🍑💪", '10h00'),
  createVideo('16/02', 'DOMINGO', '2026-02-16', 'Treino Matinal', 'short', "PÓS-NAMORADOS: Volte Ao Treino Com Tudo! 💪", '07h00'),

  // SEMANA 3 FEB
  createVideo('17/02', 'SEGUNDA', '2026-02-17', 'Corpo Todo', 'medio', "10 MIN Corpo Todo Para Iniciantes 💪", '18h00'),
  createVideo('18/02', 'TERÇA', '2026-02-18', 'Treino Matinal', 'short', "FAÇA TODA MANHÃ: 3 Exercícios Milagrosos ☀️🔥", '07h00'),
  createVideo('19/02', 'QUARTA', '2026-02-19', 'Pernas Geral', 'medio', "12 MIN Pernas Torneadas Em 4 Semanas 🦵", '18h00'),
  createVideo('20/02', 'QUINTA', '2026-02-20', 'Celulite/Flacidez', 'short', "CELULITE Sumindo? Sim! Faça Isso Diariamente 🔥", '07h00'),
  createVideo('21/02', 'SEXTA', '2026-02-21', 'HIIT/Cardio', 'medio', "8 MIN Para Encerrar Semana Com Gás! 💪🔥", '18h00'),
  createVideo('22/02', 'SÁBADO', '2026-02-22', 'Corpo Todo', 'longo', "30 MIN Treino Completo Mulheres - Resultado Garantido 🔥", '10h00'),
  createVideo('23/02', 'DOMINGO', '2026-02-23', 'Pernas Geral', 'short', "ATIVE Músculos Antes Do Treino = Resultado Dobrado 💪", '07h00'),

  // SEMANA 4 FEB
  createVideo('24/02', 'SEGUNDA', '2026-02-24', 'Abdômen/Barriga', 'medio', "10 MIN Abdômen De Aço 💪", '18h00'),
  createVideo('25/02', 'TERÇA', '2026-02-25', 'Treino Matinal', 'short', "RITUAL MATINAL Que Mudou Meu Corpo Em 30 Dias ☀️", '07h00'),
  createVideo('26/02', 'QUARTA', '2026-02-26', 'Glúteos', 'medio', "12 MIN Glúteos + Pernas Sem Equipamento 🍑🦵", '18h00'),
  createVideo('27/02', 'QUINTA', '2026-02-27', 'Celulite/Flacidez', 'short', "FLACIDEZ? Resolva Em 10 Dias 💪", '07h00'),
  createVideo('28/02', 'SEXTA', '2026-02-28', 'HIIT/Cardio', 'medio', "8 MIN Desafio Fim De Fevereiro! 🔥", '18h00'),

  // --- MARÇO ---

  // SEMANA 1 MAR
  createVideo('01/03', 'DOMINGO', '2026-03-01', 'Treino Matinal', 'short', "MARÇO CHEGOU! Faça Isso Para Resultados Incríveis 🎉", '07h00'),
  createVideo('02/03', 'SEGUNDA', '2026-03-02', 'Corpo Todo', 'medio', "10 MIN Para Começar Março Arrasando 💪", '18h00'),
  createVideo('03/03', 'TERÇA', '2026-03-03', 'Treino Matinal', 'short', "TODA MANHÃ Em MARÇO Faça Isso = Transformação Total ☀️", '07h00'),
  createVideo('04/03', 'QUARTA', '2026-03-04', 'Glúteos', 'medio', "12 MIN Glúteos De Ferro Em 21 Dias 🍑", '18h00'),
  createVideo('05/03', 'QUINTA', '2026-03-05', 'Pernas Geral', 'short', "GORDURA INTERNA COXA? Elimine Assim 🔥", '07h00'),
  createVideo('06/03', 'SEXTA', '2026-03-06', 'HIIT/Cardio', 'medio', "8 MIN Treino Rápido Pós-Trabalho 💪", '18h00'),
  createVideo('07/03', 'SÁBADO', '2026-03-07', 'Corpo Todo', 'longo', "30 MIN | 25 Exercícios Para Corpo Completo 🔥", '10h00'),
  createVideo('08/03', 'DOMINGO', '2026-03-08', 'Treino Matinal', 'short', "DIA DA MULHER: Treino Especial 5 Min 🌸💪", '07h00'),

  // SEMANA 2 MAR
  createVideo('09/03', 'SEGUNDA', '2026-03-09', 'Abdômen/Barriga', 'medio', "10 MIN Pós Dia da Mulher: Autoestima Alta 💪✨", '18h00'),
  createVideo('10/03', 'TERÇA', '2026-03-10', 'Treino Matinal', 'short', "MANHÃS DE MARÇO: Ritual Para Barriga Negativa ☀️", '07h00'),
  createVideo('11/03', 'QUARTA', '2026-03-11', 'Glúteos', 'medio', "12 MIN Para Glúteos dos SONHOS 🍑✨", '18h00'),
  createVideo('12/03', 'QUINTA', '2026-03-12', 'Cintura/Pneuzinhos', 'short', "PNEUZINHOS? Nunca Mais Com Esse Exercício 🔥", '07h00'),
  createVideo('13/03', 'SEXTA', '2026-03-13', 'HIIT/Cardio', 'medio', "8 MIN HIIT Queima Gordura Rápido 🔥", '18h00'),
  createVideo('14/03', 'SÁBADO', '2026-03-14', 'Glúteos', 'longo', "25 MIN | Desafio 200 Agachamentos 🍑💪", '10h00'),
  createVideo('15/03', 'DOMINGO', '2026-03-15', 'Pernas Geral', 'short', "SEGUNDA Vem Forte: Prepare Corpo AGORA 💪", '07h00'),

  // SEMANA 3 MAR
  createVideo('16/03', 'SEGUNDA', '2026-03-16', 'Abdômen/Barriga', 'medio', "10 MIN Abdômen Para Barriga Chapada 🔥", '18h00'),
  createVideo('17/03', 'TERÇA', '2026-03-17', 'Treino Matinal', 'short', "FAÇA TODA MANHÃ: 3 Exercícios Milagrosos ☀️", '07h00'),
  createVideo('18/03', 'QUARTA', '2026-03-18', 'Pernas Geral', 'medio', "12 MIN Pernas Torneadas Em 4 Semanas 🦵", '18h00'),
  createVideo('19/03', 'QUINTA', '2026-03-19', 'Celulite/Flacidez', 'short', "CELULITE Sumindo? Sim! Faça Isso Diariamente 🔥", '07h00'),
  createVideo('20/03', 'SEXTA', '2026-03-20', 'HIIT/Cardio', 'medio', "8 MIN Para Encerrar Semana Com Gás! 💪", '18h00'),
  createVideo('21/03', 'SÁBADO', '2026-03-21', 'Corpo Todo', 'longo', "30 MIN Treino Completo - Corpo Definido 🔥💪", '10h00'),
  createVideo('22/03', 'DOMINGO', '2026-03-22', 'Glúteos', 'short', "ATIVE Glúteos Antes Do Treino = 2x Resultado 🍑", '07h00'),

  // SEMANA 4 MAR
  createVideo('23/03', 'SEGUNDA', '2026-03-23', 'Corpo Todo', 'medio', "10 MIN Corpo Todo Para Avançar 💪", '18h00'),
  createVideo('24/03', 'TERÇA', '2026-03-24', 'Treino Matinal', 'short', "RITUAL MATINAL: 30 Dias de Transformação ☀️", '07h00'),
  createVideo('25/03', 'QUARTA', '2026-03-25', 'Glúteos', 'medio', "12 MIN Glúteos + Pernas Perfeitos 🍑🦵", '18h00'),
  createVideo('26/03', 'QUINTA', '2026-03-26', 'Celulite/Flacidez', 'short', "FLACIDEZ? Resolva Em 10 Dias 💪", '07h00'),
  createVideo('27/03', 'SEXTA', '2026-03-27', 'HIIT/Cardio', 'medio', "8 MIN Desafio Fim De Março 🔥", '18h00'),
  createVideo('28/03', 'SÁBADO', '2026-03-28', 'HIIT/Cardio', 'longo', "30 MIN | 300 REPS Desafio Extremo 🔥💪", '10h00'),
  createVideo('29/03', 'DOMINGO', '2026-03-29', 'Treino Matinal', 'short', "MARÇO ACABANDO: Veja Suas Conquistas! 🎉", '07h00'),

  // INICIO ABRIL
  createVideo('30/03', 'SEGUNDA', '2026-03-30', 'Corpo Todo', 'medio', "10 MIN Para Começar ABRIL Destruindo! 💪🔥", '18h00'),
  createVideo('31/03', 'TERÇA', '2026-03-31', 'Treino Matinal', 'short', "ÚLTIMO DIA MARÇO: Faça Isso Pra ABRIL Épico ☀️", '07h00'),
];