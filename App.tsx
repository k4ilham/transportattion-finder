
import React, { useState, useEffect, useCallback } from 'react';
import { findStations } from './services/geminiService';
import SearchForm from './components/SearchForm';
import ResultsDisplay from './components/ResultsDisplay';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import { TrainIcon, BusIcon, SubwayIcon } from './components/icons';
import { GroundingChunk } from './types';

const App: React.FC = () => {
  const [query, setQuery] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [results, setResults] = useState<string | null>(null);
  const [sources, setSources] = useState<GroundingChunk[]>([]);
  const [userLocation, setUserLocation] = useState<{ latitude: number, longitude: number } | null>(null);
  
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
          // Don't block the user, the app can work without location
        }
      );
    }
  }, []);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setResults(null);
    setSources([]);

    try {
      const response = await findStations(query, userLocation);
      setResults(response.text);
      setSources(response.sources);
    } catch (err) {
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("An unexpected error occurred.");
      }
    } finally {
      setIsLoading(false);
    }
  }, [query, isLoading, userLocation]);

  return (
    <div className="min-h-screen flex flex-col items-center p-4 sm:p-6 md:p-8">
      <main className="w-full max-w-3xl mx-auto flex flex-col items-center">
        <header className="text-center my-8 md:my-12">
          <div className="flex justify-center items-center space-x-4 mb-4">
            <TrainIcon className="h-10 w-10 text-sky-400" />
            <SubwayIcon className="h-12 w-12 text-sky-300" />
            <BusIcon className="h-10 w-10 text-sky-400" />
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-cyan-300">
            Pencari Transportasi
          </h1>
          <p className="mt-4 text-lg text-slate-400 max-w-2xl">
            Temukan stasiun KRL, LRT, MRT & Busway di Jabodetabek dengan AI.
          </p>
        </header>

        <div className="w-full bg-slate-800/30 backdrop-blur-xl border border-slate-700 rounded-2xl shadow-xl p-6 md:p-8">
          <SearchForm
            query={query}
            setQuery={setQuery}
            handleSubmit={handleSubmit}
            isLoading={isLoading}
            hasLocation={!!userLocation}
          />
        </div>

        <div className="w-full mt-6 min-h-[200px]">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorAlert message={error} />}
          {results && <ResultsDisplay results={results} sources={sources} />}
          {!isLoading && !error && !results && (
             <div className="text-center p-8 text-slate-500">
                <p>Ketik pencarian Anda di atas untuk memulai.</p>
             </div>
          )}
        </div>
        
        <footer className="w-full text-center mt-12 mb-6">
            <p className="text-slate-600 text-sm">Powered by Gemini AI</p>
        </footer>
      </main>
    </div>
  );
};

export default App;
