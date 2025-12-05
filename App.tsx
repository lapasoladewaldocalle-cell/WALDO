import React, { useState } from 'react';
import SearchArea from './components/SearchArea';
import ResultsDisplay from './components/ResultsDisplay';
import { fetchRhymes } from './services/geminiService';
import { RhymeResult, LoadingState } from './types';

function App() {
  const [loadingState, setLoadingState] = useState<LoadingState>({
    isLoading: false,
    message: '',
  });
  const [result, setResult] = useState<RhymeResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSearch = async (word: string) => {
    setLoadingState({ isLoading: true, message: 'Consultando a la musa...' });
    setError(null);
    setResult(null);

    try {
      const data = await fetchRhymes(word);
      setResult(data);
    } catch (err: any) {
      console.error(err);
      setError("Lo siento, hubo un problema al buscar rimas. Por favor verifica tu conexión o intenta con otra palabra.");
    } finally {
      setLoadingState({ isLoading: false, message: '' });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <main className="flex-grow flex flex-col items-center">
        <SearchArea onSearch={handleSearch} loadingState={loadingState} />

        {error && (
          <div className="max-w-md w-full px-4 mb-8">
            <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded-md">
              <div className="flex">
                <div className="flex-shrink-0">
                  <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                  </svg>
                </div>
                <div className="ml-3">
                  <p className="text-sm text-red-700">{error}</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {result && <ResultsDisplay data={result} />}
      </main>

      <footer className="py-6 text-center text-gray-400 text-sm">
        <p>© {new Date().getFullYear()} RimaFlow. Impulsado por Gemini AI.</p>
      </footer>
    </div>
  );
}

export default App;