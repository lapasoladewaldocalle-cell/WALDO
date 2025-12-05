import React, { useState } from 'react';
import { LoadingState } from '../types';

interface SearchAreaProps {
  onSearch: (word: string) => void;
  loadingState: LoadingState;
}

const SearchArea: React.FC<SearchAreaProps> = ({ onSearch, loadingState }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !loadingState.isLoading) {
      onSearch(input.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto text-center py-10 px-4">
      <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-brand-600 to-blue-600 mb-6 tracking-tight">
        RimaFlow
      </h1>
      <p className="text-gray-600 mb-8 text-lg">
        Encuentra la rima perfecta para tu próxima canción, poema o verso.
      </p>

      <form onSubmit={handleSubmit} className="relative w-full group">
        <div className="absolute -inset-1 bg-gradient-to-r from-brand-400 to-blue-400 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-200"></div>
        <div className="relative flex items-center bg-white rounded-xl shadow-xl overflow-hidden ring-1 ring-gray-900/5">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Escribe una palabra (ej. Corazón)"
            className="flex-1 px-6 py-4 text-lg text-gray-700 outline-none placeholder-gray-400 bg-transparent"
            disabled={loadingState.isLoading}
          />
          <button
            type="submit"
            disabled={loadingState.isLoading || !input.trim()}
            className="px-8 py-4 bg-brand-600 hover:bg-brand-700 disabled:bg-gray-300 text-white font-semibold transition-colors duration-200 flex items-center justify-center gap-2"
          >
            {loadingState.isLoading ? (
              <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            )}
            <span className="hidden sm:inline">Buscar</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchArea;