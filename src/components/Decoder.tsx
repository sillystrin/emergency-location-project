import React, { useState, useEffect } from 'react';
import { Search, Map, AlertCircle, ArrowRight, ExternalLink, MapPin, CheckCircle2 } from 'lucide-react';
import { decodeLatLng, fixTypos } from '../utils/codec';

export default function Decoder() {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<{ lat: number; lng: number } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [importedMessage, setImportedMessage] = useState<string | null>(null);

  const processCode = (rawCode: string, isImport: boolean = false) => {
    setError(null);
    setResult(null);
    setSuggestion(null);
    if (!isImport) setImportedMessage(null);

    if (!rawCode) {
      setError('Please enter an emergency code.');
      return;
    }

    let decoded = decodeLatLng(rawCode);
    
    if (decoded) {
      setResult(decoded);
      if (isImport) setImportedMessage('Location Code Imported');
    } else {
      const fixedCode = fixTypos(rawCode);
      const fixedDecoded = decodeLatLng(fixedCode);
      
      if (fixedDecoded) {
        setSuggestion(fixedCode);
        setResult(fixedDecoded);
        setError('Invalid characters detected. We applied fuzzy matching to find the closest valid code.');
        if (isImport) setImportedMessage('Location Code Imported (with corrections)');
      } else {
        setError('Invalid emergency code format. Please check the code and try again.');
      }
    }
  };

  const handleDecode = (e: React.FormEvent) => {
    e.preventDefault();
    processCode(input.trim().toUpperCase());
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const codeParam = params.get('c');
    if (codeParam) {
      const upperCode = codeParam.toUpperCase();
      setInput(upperCode);
      processCode(upperCode, true);
    }
  }, []);

  const handleOpenMaps = () => {
    if (result) {
      const url = `https://www.google.com/maps/search/?api=1&query=${result.lat},${result.lng}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight dark:text-white text-gray-900 transition-colors duration-300">Dispatcher Search</h2>
        <p className="text-gray-500 dark:text-gray-400 transition-colors duration-300">Enter a 6-character alphanumeric code to locate the caller.</p>
      </div>

      <div className="w-full bg-white dark:bg-[#1a1919] rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 p-6 space-y-6 transition-colors duration-300">
        <form onSubmit={handleDecode} className="space-y-4">
          <div className="relative">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value.toUpperCase())}
              placeholder="e.g. 4RT2-99JX"
              className="w-full pl-12 pr-4 py-4 bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-2xl font-mono tracking-widest text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent uppercase transition-all"
              maxLength={9}
            />
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500 w-6 h-6" />
          </div>
          
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-4 rounded-xl shadow-lg hover:shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
          >
            Locate Caller
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>

        {importedMessage && (
          <div className="p-4 bg-green-50 dark:bg-green-900/20 text-green-800 dark:text-green-400 rounded-xl flex items-start gap-3 border border-green-100 dark:border-green-900/50 transition-colors duration-300">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-green-600 dark:text-green-500" />
            <p className="text-sm font-medium">{importedMessage}</p>
          </div>
        )}

        {error && (
          <div className="p-4 bg-amber-50 dark:bg-amber-900/20 text-amber-800 dark:text-amber-400 rounded-xl flex items-start gap-3 border border-amber-100 dark:border-amber-900/50 transition-colors duration-300">
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-amber-600 dark:text-amber-500" />
            <div className="space-y-1">
              <p className="text-sm font-medium">{error}</p>
              {suggestion && (
                <p className="text-sm font-mono bg-amber-100 dark:bg-amber-900/50 inline-block px-2 py-1 rounded">
                  Suggested: {suggestion}
                </p>
              )}
            </div>
          </div>
        )}

        {result && (
          <div className="space-y-4 pt-4 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300">
            <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors duration-300">
              <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-800 flex items-center gap-2">
                <Map className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-medium text-gray-600 dark:text-gray-300 uppercase tracking-wider">Position Confirmation</span>
              </div>
              <div className="w-full h-[200px] bg-gray-200 dark:bg-gray-700">
                <iframe
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  allowFullScreen
                  referrerPolicy="no-referrer-when-downgrade"
                  src={`https://maps.google.com/maps?q=${result.lat},${result.lng}&z=15&output=embed`}
                ></iframe>
              </div>
              <div className="px-4 py-3 flex items-center justify-between">
                <div className="space-y-1">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Coordinates</p>
                  <p className="text-lg font-mono text-gray-900 dark:text-white">
                    {result.lat.toFixed(6)}, {result.lng.toFixed(6)}
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleOpenMaps}
              className="w-full flex items-center justify-center gap-2 bg-gray-900 dark:bg-white hover:bg-black dark:hover:bg-gray-200 text-white dark:text-gray-900 py-4 rounded-xl font-medium transition-colors"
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
