import React, { useState, useMemo } from 'react';
import { RhymeResult, SortOption, RhymeWord } from '../types';

interface ResultsDisplayProps {
  data: RhymeResult;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ data }) => {
  const [activeTab, setActiveTab] = useState<'perfect' | 'near'>('perfect');
  const [sortOption, setSortOption] = useState<SortOption>(SortOption.SYLLABLES_ASC);

  const sortRhymes = (rhymes: RhymeWord[]) => {
    return [...rhymes].sort((a, b) => {
      switch (sortOption) {
        case SortOption.SYLLABLES_ASC:
          return a.syllables - b.syllables;
        case SortOption.SYLLABLES_DESC:
          return b.syllables - a.syllables;
        case SortOption.ALPHABETICAL:
          return a.word.localeCompare(b.word);
        default:
          return 0;
      }
    });
  };

  const displayedRhymes = useMemo(() => {
    const source = activeTab === 'perfect' ? data.perfectRhymes : data.nearRhymes;
    return sortRhymes(source);
  }, [data, activeTab, sortOption]);

  // Helper to group by syllable count for better UI organization
  const groupedBySyllables = useMemo(() => {
    const groups: { [key: number]: RhymeWord[] } = {};
    displayedRhymes.forEach(word => {
      if (!groups[word.syllables]) groups[word.syllables] = [];
      groups[word.syllables].push(word);
    });
    return groups;
  }, [displayedRhymes]);

  const sortedSyllableKeys = Object.keys(groupedBySyllables)
    .map(Number)
    .sort((a, b) => (sortOption === SortOption.SYLLABLES_DESC ? b - a : a - b));

  return (
    <div className="w-full max-w-4xl mx-auto px-4 pb-20 animate-fade-in-up">
      {/* Header Info Card */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div>
            <h2 className="text-3xl font-bold text-gray-800 capitalize mb-1">
              {data.targetWord}
            </h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {data.definitions?.map((def, idx) => (
                <span key={idx} className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded-md">
                  {def}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-brand-50 border border-brand-100 p-4 rounded-xl max-w-md">
            <h3 className="text-xs font-bold text-brand-600 uppercase tracking-wide mb-2">Inspiración</h3>
            <p className="text-brand-900 italic font-serif leading-relaxed">
              "{data.creativeVerse}"
            </p>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4">
        {/* Tabs */}
        <div className="bg-gray-200 p-1 rounded-xl flex gap-1 w-full sm:w-auto">
          <button
            onClick={() => setActiveTab('perfect')}
            className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'perfect'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Rima Consonante
          </button>
          <button
            onClick={() => setActiveTab('near')}
            className={`flex-1 sm:flex-none px-6 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
              activeTab === 'near'
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            Rima Asonante
          </button>
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as SortOption)}
            className="appearance-none bg-white border border-gray-200 text-gray-700 py-2 pl-4 pr-10 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-transparent text-sm font-medium cursor-pointer"
          >
            {Object.values(SortOption).map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-gray-700">
            <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
              <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Grid of Results */}
      <div className="space-y-8">
        {displayedRhymes.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            No se encontraron rimas para esta categoría.
          </div>
        ) : (
          sortedSyllableKeys.map((syllableCount) => (
            <div key={syllableCount} className="animate-fade-in">
              <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-3 ml-1 border-b border-gray-100 pb-1">
                {syllableCount} {syllableCount === 1 ? 'Sílaba' : 'Sílabas'}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3">
                {groupedBySyllables[syllableCount].map((item, idx) => (
                  <div
                    key={`${item.word}-${idx}`}
                    className="group relative bg-white border border-gray-100 hover:border-brand-300 hover:shadow-md rounded-xl p-3 transition-all duration-200 cursor-default"
                  >
                    <p className="text-gray-800 font-medium text-lg text-center capitalize group-hover:text-brand-600">
                      {item.word}
                    </p>
                    {item.definition && (
                      <div className="absolute opacity-0 group-hover:opacity-100 transition-opacity duration-200 bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 bg-gray-900 text-white text-xs p-2 rounded-lg pointer-events-none z-10 text-center shadow-lg">
                        {item.definition}
                        <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ResultsDisplay;