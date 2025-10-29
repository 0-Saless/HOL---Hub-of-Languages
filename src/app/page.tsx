"use client"; // Precisa ser cliente para usar hooks (useState) e o Link (useRouter)

import { useState } from 'react';
import { useRouter } from 'next/navigation'; // Hook para redirecionar
import { LanguageSelector } from '@/components/LanguageSelector';

export default function HomePage() {
  const router = useRouter(); // Hook para navegação
  
  // Estado para guardar os idiomas que o usuário selecionou
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);

  // Função que será chamada pelo LanguageSelector
  const handleSelectionChange = (languages: string[]) => {
    setSelectedLanguages(languages);
  };

  // Função do botão "Começar"
  const handleStart = () => {
    // Validação: Exige pelo menos 1 idioma para começar
    if (selectedLanguages.length === 0) {
      alert("Por favor, selecione pelo menos 1 idioma para começar.");
      return;
    }

    // Opcional: Salvar a seleção no localStorage para uso futuro
    // localStorage.setItem('hol-selected-languages', JSON.stringify(selectedLanguages));

    // Redireciona o usuário para a Semana 1
    router.push('/week/1');
  };

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-8 bg-gray-50">
      
      {/* Cabeçalho */}
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-indigo-700 mb-3">
          HOL - Hub of Languages
        </h1>
        <p className="text-xl text-gray-600">
          Aprenda frases úteis em 4 idiomas, uma semana de cada vez.
        </p>
      </div>

      {/* Seletor de Idiomas */}
      <LanguageSelector onChange={handleSelectionChange} />

      {/* Botão de Ação */}
      <button
        onClick={handleStart}
        disabled={selectedLanguages.length === 0} // Desabilita se nada foi selecionado
        className="
          px-12 py-4 mt-10 text-xl font-bold text-white 
          bg-indigo-600 rounded-lg shadow-lg 
          hover:bg-indigo-700 transition-colors 
          focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2
          disabled:bg-gray-400 disabled:cursor-not-allowed
        "
      >
        Começar Mês
      </button>
      
    </main>
  );
}