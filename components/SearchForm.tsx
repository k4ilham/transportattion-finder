
import React from 'react';
import { SearchIcon, LocationIcon } from './icons';

interface SearchFormProps {
  query: string;
  setQuery: (query: string) => void;
  handleSubmit: (e: React.FormEvent) => void;
  isLoading: boolean;
  hasLocation: boolean;
}

const SearchForm: React.FC<SearchFormProps> = ({ query, setQuery, handleSubmit, isLoading, hasLocation }) => {
  return (
    <form onSubmit={handleSubmit} className="w-full space-y-4">
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Contoh: stasiun LRT terdekat dari Monas"
          className="w-full bg-slate-800 border-2 border-slate-700 rounded-full py-4 pl-6 pr-40 text-lg text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-sky-500 transition duration-300"
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !query.trim()}
          className="absolute inset-y-2 right-2 flex items-center bg-sky-600 text-white font-bold rounded-full px-6 py-2 hover:bg-sky-500 disabled:bg-slate-600 disabled:cursor-not-allowed transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-800 focus:ring-sky-500"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              <span>...</span>
            </>
          ) : (
             <>
               <SearchIcon className="h-5 w-5 mr-2" />
               Cari
             </>
          )}
        </button>
      </div>
      <div className={`flex items-center justify-center transition-opacity duration-500 ${hasLocation ? 'opacity-100' : 'opacity-50'}`}>
        <LocationIcon className={`h-4 w-4 mr-2 ${hasLocation ? 'text-green-400' : 'text-slate-500'}`} />
        <span className={`text-sm ${hasLocation ? 'text-green-400' : 'text-slate-500'}`}>
          {hasLocation ? 'Lokasi Anda aktif' : 'Mencari lokasi...'}
        </span>
      </div>
    </form>
  );
};

export default SearchForm;
