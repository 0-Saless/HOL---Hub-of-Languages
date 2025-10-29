"use client";

import { useState } from 'react';
import { clsx } from 'clsx';

// Interface para representar os idiomas
interface LanguageOption {
  code: string; // 'en'
  name: string; // 'Inglês'
  flag: string; // '🇺🇸'
}

// Os idiomas disponíveis no nosso MVP (baseados no phrases.json)
const availableLanguages: LanguageOption[] = [
  { code: 'en', name: 'Inglês', flag: 'EN' }, // Era 🇺🇸
  { code: 'es', name: 'Espanhol', flag: 'ES' }, // Era 🇪🇸
  { code: 'fr', name: 'Francês', flag: 'FR' }, // Era 🇫🇷
  { code: 'it', name: 'Italiano', flag: 'IT' }, // Era 🇮🇹
];

// Definimos o limite de seleção conforme o seu plano
const SELECTION_LIMIT = 4;

interface LanguageSelectorProps {
  /** * Função chamada quando a seleção muda. 
   * Retorna os códigos (ex: ['en', 'es'])
   */
  onChange: (selectedLanguages: string[]) => void;
}

export const LanguageSelector: React.FC<LanguageSelectorProps> = ({ onChange }) => {
  // Estado para guardar os códigos dos idiomas selecionados (ex: ['en', 'fr'])
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const handleToggle = (code: string) => {
    // Cria uma cópia do Set de seleção
    const newSelection = new Set(selected);

    if (newSelection.has(code)) {
      // Se já está selecionado, remove
      newSelection.delete(code);
    } else {
      // Se não está selecionado, adiciona
      if (newSelection.size < SELECTION_LIMIT) {
        newSelection.add(code);
      } else {
        // Opcional: Avisa o usuário que o limite foi atingido
        alert(`Você só pode selecionar até ${SELECTION_LIMIT} idiomas.`);
      }
    }

    // Atualiza o estado
    setSelected(newSelection);
    // Notifica o componente pai (a página) sobre a mudança
    onChange(Array.from(newSelection));
  };

  return (
    <div className="w-full max-w-lg">
      <h3 className="mb-4 text-lg font-semibold text-center text-gray-700">
        Escolha até {SELECTION_LIMIT} idiomas para praticar este mês:
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {availableLanguages.map((lang) => {
          const isSelected = selected.has(lang.code);
          return (
            <button
              key={lang.code}
              onClick={() => handleToggle(lang.code)}
              className={clsx(
                'flex flex-col items-center p-6 border-2 rounded-lg transition-all',
                isSelected
                  ? 'border-indigo-600 bg-indigo-50 shadow-md' // Estilo selecionado
                  : 'border-gray-300 bg-white hover:border-gray-400' // Estilo padrão
              )}
            >
              <span className="text-5xl mb-3" role="img" aria-label={lang.name}>
                {lang.flag}
              </span>
              <span className="text-lg font-medium text-gray-800">
                {lang.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
};