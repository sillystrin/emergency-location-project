import React, { useState } from 'react';
import { MapPin, Volume2, Copy, AlertTriangle, Loader2, Check } from 'lucide-react';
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

  return (
    <div className="flex flex-col items-center justify-center w-full max-w-md mx-auto space-y-8">
      <div className="text-center space-y-2">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Emergency Location</h2>
        <p className="text-gray-500">Get a speech-optimized code to read to 911 dispatchers.</p>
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
        <div className="w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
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
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 py-4 rounded-xl font-medium transition-colors"
              >
                <Volume2 className="w-5 h-5" />
                Read Aloud
              </button>
              <button
                onClick={handleCopy}
                className="flex-1 flex items-center justify-center gap-2 bg-gray-100 hover:bg-gray-200 text-gray-900 py-4 rounded-xl font-medium transition-colors"
              >
                {copied ? <Check className="w-5 h-5 text-green-600" /> : <Copy className="w-5 h-5" />}
                {copied ? 'Copied!' : 'Copy'}
              </button>
            </div>

            {coords && (
              <div className="flex items-center justify-center gap-2 text-sm text-gray-500 bg-gray-50 py-3 rounded-lg border border-gray-100">
                <MapPin className="w-4 h-4" />
                <span>{coords.lat.toFixed(6)}, {coords.lng.toFixed(6)}</span>
              </div>
            )}

            <button
              onClick={() => setCode(null)}
              className="w-full text-center text-[#1a73e8] font-medium hover:text-blue-700 py-2"
            >
              Generate New Code
            </button>
          </div>
        </div>
      )}

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-xl flex items-start gap-3 w-full border border-red-100">
          <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
          <p className="text-sm">{error}</p>
        </div>
      )}
    </div>
  );
}
