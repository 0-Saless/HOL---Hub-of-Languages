"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { Phrase, getPhrasesByWeek } from '@/lib/phrases';
import { LanguageCard } from '@/components/LanguageCard';
import { ProgressBar } from '@/components/ProgressBar';

/** Chave usada para salvar o progresso no localStorage. */
const PROGRESS_STORAGE_KEY = 'hol-progress';

/**
 * Carrega o progresso salvo no localStorage.
 * Retorna um objeto vazio se nada for encontrado ou se estiver no servidor.
 */
function loadProgress(): Record<string, boolean> {
  if (typeof window === 'undefined') {
    return {};
  }
  
  const savedProgress = localStorage.getItem(PROGRESS_STORAGE_KEY);
  if (savedProgress) {
    try {
      return JSON.parse(savedProgress);
    } catch (e) {
      console.error("Falha ao carregar progresso:", e);
      return {};
    }
  }
  return {};
}

/**
 * Salva o progresso no localStorage.
 */
function saveProgress(progress: Record<string, boolean>) {
  if (typeof window === 'undefined') return;
  
  try {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.error("Falha ao salvar progresso:", e);
  }
}


export default function WeekPage() {
  const params = useParams(); 
  const weekNumber = Number(params.week);

  // Carrega as frases da semana de forma síncrona
  const phrases: Phrase[] = getPhrasesByWeek(weekNumber);

  // O progresso é gerenciado pelo estado
  const [progress, setProgress] = useState<Record<string, boolean>>({});

  // Efeito para carregar o progresso do localStorage (apenas no cliente)
  useEffect(() => {
    const loadedProgress = loadProgress();
    
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setProgress(loadedProgress);
    
  }, []); // Array vazio: Roda apenas uma vez no "mount" do cliente

  /**
   * Atualiza o estado e salva o progresso quando um card é concluído.
   */
  const handleMarkComplete = (phraseId: string) => {
    const newProgress = {
      ...progress,
      [phraseId]: true,
    };
    setProgress(newProgress);
    saveProgress(newProgress);
  };

  /**
   * Calcula o número de frases concluídas nesta semana.
   */
  const completedCount = phrases.reduce((count, phrase) => {
    if (progress[phrase.id] === true) {
      return count + 1;
    }
    return count;
  }, 0);

  // --- Renderização ---
  return (
    <main className="flex flex-col items-center min-h-screen p-4 sm:p-8 bg-gray-50">
      
      <div className="w-full max-w-md">

        <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
          Semana {weekNumber}
        </h1>

        <ProgressBar
          current={completedCount}
          total={phrases.length} 
          className="mb-8"
        />

        <div className="w-full space-y-6">
          {phrases.length > 0 ? (
            phrases.map((phrase) => (
              <LanguageCard
                key={phrase.id}
                phrase={phrase}
                isCompleted={progress[phrase.id] || false}
                onMarkComplete={handleMarkComplete}
              />
            ))
          ) : (
            <p className="text-center text-gray-600">
              (Semana inválida ou sem frases)
            </p>
          )}
        </div>

        {/* Navegação entre semanas */}
        <div className="flex justify-between w-full mt-8">
          {weekNumber > 1 ? (
            <Link href={`/week/${weekNumber - 1}`} className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
              &larr; Semana Anterior
            </Link>
          ) : (
            <div /> // Espaçador para manter o layout
          )}
          {weekNumber < 4 ? (
            <Link href={`/week/${weekNumber + 1}`} className="px-4 py-2 text-white bg-indigo-600 rounded-lg hover:bg-indigo-700">
              Próxima Semana &rarr;
            </Link>
          ) : (
            <div /> // Espaçador
          )}
        </div>
      </div>
    </main>
  );
}