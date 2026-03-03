import React, { useState } from 'react';
import { MapPin, Volume2, Copy, AlertTriangle, Loader2, Check, ExternalLink } from 'lucide-react';
import { encodeLatLng, speakCode } from '../utils/codec';

export default function Encoder() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState<string | null>(null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleGetLocation = () => {
    setLoading(true);
    setError(null);
    setCode(null);
    setCoords(null);

    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCoords({ lat: latitude, lng: longitude });
        const generatedCode = encodeLatLng(latitude, longitude);
        setCode(generatedCode);
        setLoading(false);
      },
      (err) => {
        setError(err.message || 'Failed to retrieve location.');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handleCopy = () => {
    if (code) {
      navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleOpenMaps = () => {
    if (coords) {
      const url = `https://www.google.com/maps/search/?api=1&query=${coords.lat},${coords.lng}`;
      window.open(url, '_blank', 'noopener,noreferrer');
    }
  };

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight dark:text-white text-gray-900 transition-colors duration-300">Emergency Location</h2>
        <p className="text-gray-500 dark:text-gray-400 transition-colors duration-300">Get a speech-optimized code to read to 911 dispatchers.</p>
      </div>

      {!code ? (
        <button
          onClick={handleGetLocation}
          disabled={loading}
          className="relative group w-64 h-64 rounded-full bg-[#1a73e8] hover:bg-blue-700 text-white shadow-2xl hover:shadow-[#1a73e8]/50 transition-all duration-300 flex flex-col items-center justify-center disabled:opacity-70 disabled:cursor-not-allowed"
        >
          <div className="absolute inset-0 rounded-full border-4 border-blue-400 opacity-0 group-hover:animate-ping" />
          {loading ? (
            <Loader2 className="w-16 h-16 animate-spin mb-4" />
          ) : (
            <MapPin className="w-16 h-16 mb-4" />
          )}
          <span className="text-xl font-bold uppercase tracking-wider text-center px-6">
            {loading ? 'Locating...' : 'Get My Code'}
          </span>
        </button>
      ) : (
        <div className="w-full bg-white dark:bg-[#1a1919] rounded-3xl shadow-xl border border-gray-100 dark:border-gray-800 overflow-hidden transition-colors duration-300">
          <div className="bg-[#1a73e8] p-6 text-center">
            <h3 className="text-blue-100 font-medium uppercase tracking-widest text-sm mb-2">Your Emergency Code</h3>
            <div className="text-5xl sm:text-6xl font-mono font-bold text-white tracking-widest">
              {code}
            </div>
          </div>
          
          <div className="p-6 space-y-6">
            <div className="flex gap-4">
              <button
                onClick={() => speakCode(code)}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white py-4 rounded-xl font-medium transition-colors"
              >
                <Volume2 className="w-5 h-5" />
                Read Aloud
              </button>
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 text-gray-900 dark:text-white py-4 rounded-xl font-medium transition-colors"
              >
                {copied ? <Check className="w-5 h-5 text-green-600 dark:text-green-400" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {coords && (
              <div className="space-y-4">
                <div className="flex items-center justify-center gap-2 text-sm text-gray-500 dark:text-gray-400 bg-gray-50 dark:bg-gray-800/50 py-3 rounded-lg border border-gray-100 dark:border-gray-800 transition-colors duration-300">
                  <MapPin className="w-4 h-4" />
                  <span>{coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}</span>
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

            <button
              onClick={() => setCode(null)}
              className="w-full text-center text-[#1a73e8] dark:text-blue-400 font-medium hover:text-blue-700 dark:hover:text-blue-300 py-2 transition-colors duration-300"
            >
              Generate New Code
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-400 rounded-xl flex items-start gap-3 w-full border border-red-100 dark:border-red-900/50 transition-colors duration-300">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
