"use client";

import { useState } from 'react';
import { Phrase } from '../lib/phrases'; // 1. Importa a tipagem da Frase
import { AudioPlayer } from './AudioPlayer'; // 2. Importa o player que criamos
import { clsx } from 'clsx';

interface LanguageCardProps {
  phrase: Phrase;
  isCompleted: boolean;
  /** Função chamada quando o usuário clica em "Concluído" */
  onMarkComplete: (phraseId: string) => void;
}

export const LanguageCard: React.FC<LanguageCardProps> = ({ 
  phrase, 
  isCompleted, 
  onMarkComplete 
}) => {
  // Estado para controlar se a tradução PT-BR está visível
  const [showTranslation, setShowTranslation] = useState(false);

  const handleToggleTranslation = () => {
    setShowTranslation(prev => !prev);
  };

  const handleComplete = () => {
    onMarkComplete(phrase.id);
  };

  // Ícone de bandeira (Emoji simples para o MVP)
  const getFlagEmoji = (lang: string) => {
    if (lang === 'en') return '🇺🇸'; // ou 🇬🇧
    if (lang === 'es') return '🇪🇸';
    if (lang === 'fr') return '🇫🇷';
    if (lang === 'it') return '🇮🇹';
    return '🏳️';
  };

  return (
    <div
      className={clsx(
        'w-full max-w-md p-6 rounded-lg shadow-lg border',
        'transition-all',
        isCompleted
          ? 'bg-green-50 border-green-300' // Estilo quando completo
          : 'bg-white border-gray-200'     // Estilo padrão
      )}
    >
      {/* 1. Cabeçalho (Bandeira e Idioma) */}
      <div className="flex items-center justify-between mb-4">
        <span className="text-3xl" role="img" aria-label={`Idioma: ${phrase.language}`}>
          {getFlagEmoji(phrase.language)}
        </span>
        
        {isCompleted && (
          <span className="px-3 py-1 text-xs font-semibold text-green-800 bg-green-200 rounded-full">
            Concluído
          </span>
        )}
      </div>

      {/* 2. Frase Original (Alvo) */}
      <p className="mb-4 text-2xl font-bold text-gray-800">
        &quot;{phrase.text_original}&quot;
      </p>

      {/* 3. Botão de Ouvir (AudioPlayer) */}
      <div className="flex items-center justify-center mb-6">
        <AudioPlayer 
          text={phrase.text_original} 
          lang={phrase.language} 
        />
      </div>

      {/* 4. Seção da Tradução (Recolhível) */}
      <div>
        <button
          onClick={handleToggleTranslation}
          className="mb-2 text-sm font-medium text-gray-600 hover:text-gray-900"
        >
          {showTranslation ? 'Esconder Tradução' : 'Mostrar Tradução'}
        </button>
        
        {showTranslation && (
          <p className="p-3 text-lg text-gray-700 bg-gray-100 rounded-md">
            {phrase.text_ptbr}
          </p>
        )}
      </div>

      {/* 5. Botão de Concluir (se ainda não estiver concluído) */}
      {!isCompleted && (
        <button
          onClick={handleComplete}
          className="w-full px-4 py-3 mt-6 font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
        >
          Marcar como Concluído
        </button>
      )}
    </div>
  );
};