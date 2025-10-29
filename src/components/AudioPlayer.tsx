"use client";

import { useState } from 'react';
import { speak } from '../lib/tts'; // Importa a nova função 'speak'
import { clsx } from 'clsx';

interface AudioPlayerProps {
  text: string;
  lang: string;
  className?: string;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ text, lang, className }) => {
  const [isSpeaking, setIsSpeaking] = useState(false);

  const handleSpeak = () => {
    if (isSpeaking) return;
    
    setIsSpeaking(true);

    // --- MUDANÇA CRÍTICA ---

    // 1. Define a função de callback que o 'speak' irá chamar.
    const onSpeakEnd = () => {
      setIsSpeaking(false);
    };

    // 2. Removemos os listeners globais (que não eram confiáveis)
    // window.speechSynthesis.removeEventListener('end', onSpeakEnd);
    // window.speechSynthesis.removeEventListener('error', onSpeakEnd);

    // 3. Chamamos 'speak' passando o callback como terceiro argumento
    speak(text, lang, onSpeakEnd);

    // -------------------------
  };

  return (
    <button
      type="button"
      onClick={handleSpeak}
      disabled={isSpeaking} // Agora deve voltar a 'false' corretamente
      className={clsx(
        'flex items-center justify-center w-12 h-12 rounded-full',
        'bg-indigo-600 text-white',
        'hover:bg-indigo-700 transition-colors',
        'disabled:bg-gray-400 disabled:cursor-not-allowed',
        className
      )}
      aria-label="Ouvir a pronúncia"
      title="Ouvir"
    >
      <span className="text-2xl" role="img" aria-hidden="true">
        🔊
      </span>
    </button>
  );
};