import React, { useState } from 'react';
import { Search, Map, AlertCircle, ArrowRight, ExternalLink } from 'lucide-react';
import { decodeLatLng, fixTypos } from '../utils/codec';

export default function Decoder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);

  const handleDecode = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);
    setSuggestion(null);

    const rawCode = input.trim().toUpperCase();
    if (!rawCode) {
      setError('Please enter an emergency code.');
      return;
    }

    // Attempt to decode directly
    let decoded = decodeLatLng(rawCode);
    
    if (decoded) {
      setResult(decoded);
    } else {
      // If invalid, try fuzzy matching
      const fixedCode = fixTypos(rawCode);
      const fixedDecoded = decodeLatLng(fixedCode);
      
      if (fixedDecoded) {
        setSuggestion(fixedCode);
        setResult(fixedDecoded);
        setError('Invalid characters detected. We applied fuzzy matching to find the closest valid code.');
      } else {
        setError('Invalid emergency code format. Please check the code and try again.');
      }
    }
  };

  const handleOpenMaps = () => {
    if (result) {
      const url = `https://www.google.com/maps/search/?api=1&query=${result.lat},${result.lng}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Dispatcher Search</h2>
        <p className="text-gray-500">Enter a 6-character alphanumeric code to locate the caller.</p>
      </div>

      <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 p-6 space-y-6">
        <form onSubmit={handleDecode} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              placeholder="e.g. 4RT2-99JX"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-xl text-2xl font-mono tracking-widest text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase transition-all"
              maxLength={9}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6" />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
          >
            Locate Caller
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {error && (
          <div className="p-4 bg-amber-50 text-amber-800 rounded-xl flex items-start gap-3 border border-amber-100">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600" />
            <div className="space-y-1">
              <p className="text-sm font-medium">{error}</p>
              {suggestion && (
                <p className="text-sm font-mono bg-amber-100 inline-block px-2 py-1 rounded">
                  Suggested: {suggestion}
                </p>
              )}
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-4 pt-4 border-t border-gray-100">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-200 flex items-center justify-between">
              <div className="space-y-1">
                <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">Coordinates</p>
                <p className="text-lg font-mono text-gray-900">
                  {result.lat.toFixed(6)}, {result.lng.toFixed(6)}
                </p>
              </div>
              <Map className="w-8 h-8 text-blue-500 opacity-50" />
            </div>

            <button
              onClick={handleOpenMaps}
              className="w-full flex items-center justify-center gap-2 bg-gray-900 hover:bg-black text-white py-4 rounded-xl font-medium transition-colors"
            >
              Open in Google Maps
              <ExternalLink className="w-5 h-5" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
