"use client"; // Não é estritamente necessário se não tiver hooks, mas boa prática para componentes.

import React from 'react';

interface ProgressBarProps {
  /** O valor atual do progresso (ex: 2) */
  current: number;
  /** O valor total para atingir 100% (ex: 4) */
  total: number;
  /** Classes Tailwind CSS adicionais */
  className?: string;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({ current, total, className = '' }) => {
  // Evita divisão por zero se o total for 0
  const percentage = total > 0 ? (current / total) * 100 : 0;

  return (
    <div className={`w-full ${className}`}>
      {/* 1. Rótulo (ex: "Progresso da Semana: 2 de 4") */}
      <div className="flex justify-between mb-1">
        <span className="text-sm font-medium text-gray-700">
          Progresso da Semana
        </span>
        <span className="text-sm font-medium text-gray-700">
          {current} de {total}
        </span>
      </div>
      
      {/* 2. O Contêiner da Barra (cinza claro) */}
      <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700">
        
        {/* 3. A Barra de Progresso Interna (azul/índigo) */}
        <div
          className="bg-indigo-600 h-2.5 rounded-full transition-all duration-300 ease-out"
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
};