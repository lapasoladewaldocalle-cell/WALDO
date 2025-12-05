export interface RhymeWord {
  word: string;
  syllables: number;
  definition?: string;
}

export interface RhymeResult {
  targetWord: string;
  definitions: string[];
  perfectRhymes: RhymeWord[]; // Rima Consonante
  nearRhymes: RhymeWord[];    // Rima Asonante
  creativeVerse: string;      // A generated short verse using the word
}

export interface LoadingState {
  isLoading: boolean;
  message: string;
}

export enum SortOption {
  SYLLABLES_ASC = 'Sílabas (Menor a Mayor)',
  SYLLABLES_DESC = 'Sílabas (Mayor a Menor)',
  ALPHABETICAL = 'A-Z',
}