// src/lib/phrases.ts
import phrasesData from '../data/phrases.json';

/**
 * Define a estrutura de uma Frase, baseada no JSON e no schema do Supabase.
 */
export interface Phrase {
  id: string;
  week: number;
  language: string; // ex: 'en', 'es', 'fr'
  text_original: string;
  text_ptbr: string;
  audio_url?: string | null; // Opcional, para quando migrarmos do TTS
}

// Carrega todos os dados do JSON e garante a tipagem
const allPhrases: Phrase[] = phrasesData as Phrase[];

/**
 * Retorna todas as frases do arquivo JSON.
 */
export function getAllPhrases(): Phrase[] {
  return allPhrases;
}

/**
 * Filtra e retorna as frases para uma semana específica.
 * @param weekNumber O número da semana (ex: 1, 2, 3, 4)
 */
export function getPhrasesByWeek(weekNumber: number): Phrase[] {
  const numericWeek = Number(weekNumber);
  return allPhrases.filter(phrase => phrase.week === numericWeek);
}

/**
 * Retorna uma frase específica pelo seu ID.
 */
export function getPhraseById(id: string): Phrase | undefined {
  return allPhrases.find(phrase => phrase.id === id);
}

/**
 * Retorna uma lista de códigos de idiomas únicos disponíveis nos dados.
 */
export function getAvailableLanguages(): string[] {
  // Cria um Set (que só permite valores únicos) e depois converte para Array
  const langSet = new Set(allPhrases.map(p => p.language));
  return Array.from(langSet);
}