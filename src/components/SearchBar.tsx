import { useState, useEffect } from 'react';
import type { SearchResult } from '../services/geocoding';
import { searchAddress } from '../services/geocoding';

interface SearchBarProps {
    onDestinationSelect: (lat: number, lon: number, name: string) => void;
}

const SearchBar = ({ onDestinationSelect }: SearchBarProps) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState<SearchResult[]>([]);
    const [isFocused, setIsFocused] = useState(false);
    const [loading, setLoading] = useState(false);

    // Debounce search
    useEffect(() => {
        const timer = setTimeout(async () => {
            if (query.length >= 3) {
                setLoading(true);
                const data = await searchAddress(query);
                setResults(data);
                setLoading(false);
            } else {
                setResults([]);
            }
        }, 500);

        return () => clearTimeout(timer);
    }, [query]);

    return (
        <div className="absolute top-4 left-4 z-[1000] w-96 font-sans">
            <div className={`relative bg-white/90 backdrop-blur-sm rounded-lg shadow-lg transition-all duration-300 ${isFocused ? 'ring-2 ring-tesla-blue' : ''}`}>
                <div className="flex items-center px-4 py-3">
                    <svg className="w-5 h-5 text-gray-500 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                    <input
                        type="text"
                        className="w-full bg-transparent border-none outline-none text-gray-800 placeholder-gray-500 font-medium"
                        placeholder="Navigate"
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        onFocus={() => setIsFocused(true)}
                        onBlur={() => setTimeout(() => setIsFocused(false), 200)} // Delay to allow click
                    />
                </div>

                {/* Results Dropdown */}
                {(results.length > 0 || loading) && isFocused && (
                    <div className="absolute top-full left-0 right-0 mt-2 bg-white/95 backdrop-blur-md rounded-lg shadow-xl overflow-hidden max-h-80 overflow-y-auto">
                        {loading ? (
                            <div className="p-4 text-gray-500 text-sm">Searching...</div>
                        ) : (
                            <ul>
                                {results.map((result) => (
                                    <li
                                        key={result.place_id}
                                        className="px-4 py-3 hover:bg-gray-100 cursor-pointer border-b border-gray-100 last:border-none"
                                        onClick={() => {
                                            onDestinationSelect(parseFloat(result.lat), parseFloat(result.lon), result.display_name);
                                            setQuery(result.display_name.split(',')[0]); // Shorten name for display
                                            setIsFocused(false);
                                        }}
                                    >
                                        <div className="font-medium text-gray-800 truncate">{result.display_name.split(',')[0]}</div>
                                        <div className="text-xs text-gray-500 truncate">{result.display_name}</div>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

export default SearchBar;
