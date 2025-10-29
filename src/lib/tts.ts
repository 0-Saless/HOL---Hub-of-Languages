// src/lib/tts.ts

const LANGUAGE_MAP: Record<string, string> = {
  en: 'en-US',
  es: 'es-ES',
  fr: 'fr-FR',
  it: 'it-IT',
  pt: 'pt-BR',
};

/**
 * Função principal para falar um texto usando a Web Speech API.
 * @param text O texto que deve ser falado.
 * @param lang O código curto do idioma (ex: 'en', 'es').
 * @param onEndCallback A função a ser chamada quando a fala terminar (ou falhar).
 */
export function speak(
  text: string, 
  lang: string, 
  onEndCallback: () => void // <-- NOVO ARGUMENTO
): void {
  
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    console.warn("Web Speech API não é suportado.");
    onEndCallback(); // Chama o callback para resetar o estado do botão
    return;
  }

  const apiLang = LANGUAGE_MAP[lang] || 'en-US';
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = apiLang;

  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find(v => v.lang === apiLang);
  if (voice) {
    utterance.voice = voice;
  }

  // --- MUDANÇA CRÍTICA ---
  // Anexa os listeners diretamente no 'utterance'.
  // Isso é muito mais confiável.
  utterance.onend = onEndCallback;
  utterance.onerror = (event) => {
    console.error("Erro no Web Speech API:", event);
    onEndCallback(); // Reseta o botão mesmo se der erro
  };
  // -------------------------

  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(utterance);
}