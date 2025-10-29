
import React from 'react';
import { GroundingChunk } from '../types';
import { MapPinIcon } from './icons';

interface ResultsDisplayProps {
  results: string;
  sources: GroundingChunk[];
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ results, sources }) => {
  // A simple pseudo-markdown parser
  const renderText = (text: string) => {
    return text.split('\n').map((line, index) => {
      if (line.startsWith('### ')) {
        return <h3 key={index} className="text-xl font-bold text-sky-300 mt-4 mb-2">{line.substring(4)}</h3>;
      }
      if (line.startsWith('## ')) {
        return <h2 key={index} className="text-2xl font-bold text-sky-400 mt-6 mb-3">{line.substring(3)}</h2>;
      }
      if (line.startsWith('# ')) {
        return <h1 key={index} className="text-3xl font-bold text-sky-500 mt-8 mb-4">{line.substring(2)}</h1>;
      }
      if (line.startsWith('* ')) {
        return <li key={index} className="ml-6 list-disc">{line.substring(2)}</li>;
      }
      if (line.trim() === '') {
        return <br key={index} />;
      }
      return <p key={index} className="my-2">{line}</p>;
    });
  };


  return (
    <div className="w-full mt-6 animate-fade-in">
      <div className="bg-slate-800/50 border border-slate-700 rounded-xl p-6 shadow-2xl backdrop-blur-sm">
        <div className="prose prose-invert prose-p:text-slate-300 prose-headings:text-sky-400 max-w-none">
           {renderText(results)}
        </div>
      </div>

      {sources && sources.length > 0 && (
        <div className="mt-8">
          <h3 className="text-xl font-semibold text-slate-300 mb-4">Sumber & Lokasi Peta</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sources.map((source, index) => source.maps && (
              <a
                key={index}
                href={source.maps.uri}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-slate-800 p-4 rounded-lg flex items-start space-x-4 hover:bg-slate-700 hover:ring-2 hover:ring-sky-500 transition-all duration-300"
              >
                <MapPinIcon className="h-6 w-6 text-sky-400 flex-shrink-0 mt-1" />
                <div>
                  <p className="font-bold text-sky-300">{source.maps.title}</p>
                  <p className="text-xs text-slate-400 truncate">{source.maps.uri}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default ResultsDisplay;
