import React, { useState, useEffect, useRef } from 'react';
import { Search, Loader2, MapPin } from 'lucide-react';
import { cn } from '../lib/utils';
import googleMapsService from '../services/googleMapsService';

const SearchBar = ({ onLocationSelect }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    const wrapperRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (query.length > 2) {
                setIsLoading(true);
                try {
                    // Use Google Places API with Nominatim fallback
                    const data = await googleMapsService.searchPlaces(query);
                    setResults(data);
                    setIsOpen(true);
                } catch (error) {
                    console.error('Error searching location:', error);
                    setResults([]);
                } finally {
                    setIsLoading(false);
                }
            } else {
                setResults([]);
                setIsOpen(false);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [query]);

    const handleSelect = async (result) => {
        try {
            setIsLoading(true);
            let locationData;

            // If it's a Google result, get place details
            if (result.source === 'google' && result.placeId) {
                locationData = await googleMapsService.getPlaceDetails(result.placeId);
                // Reset session token after selection (Google best practice)
                googleMapsService.resetSessionToken();
            } else {
                // Nominatim result already has coordinates
                locationData = {
                    lat: result.lat,
                    lng: result.lng,
                    formattedAddress: result.description,
                    name: result.mainText
                };
            }

            onLocationSelect({
                lat: locationData.lat,
                lng: locationData.lng,
                displayName: locationData.formattedAddress || result.description,
                name: locationData.name || result.mainText
            });

            setQuery(result.mainText);
            setIsOpen(false);
        } catch (error) {
            console.error('Error getting place details:', error);
            // Fallback: use whatever data we have
            if (result.lat && result.lng) {
                onLocationSelect({
                    lat: result.lat,
                    lng: result.lng,
                    displayName: result.description
                });
                setQuery(result.mainText);
                setIsOpen(false);
            }
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div ref={wrapperRef} className="relative w-full max-w-md z-[1000]">
            <div className="relative">
                <input
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Search location..."
                    className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-card/90 backdrop-blur shadow-sm focus:ring-2 focus:ring-primary outline-none"
                />
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
                    {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
                </div>
            </div>

            {isOpen && results.length > 0 && (
                <div className="absolute top-full left-0 w-full mt-2 bg-card rounded-lg border border-border shadow-lg max-h-60 overflow-y-auto animate-in fade-in zoom-in-95 duration-100">
                    {results.map((result, index) => (
                        <button
                            key={result.placeId || `${result.lat}-${result.lng}-${index}`}
                            onClick={() => handleSelect(result)}
                            className="w-full text-left px-4 py-3 hover:bg-muted/50 transition-colors border-b border-border last:border-0 flex items-start gap-3"
                        >
                            <MapPin className="w-4 h-4 mt-1 text-primary shrink-0" />
                            <div className="flex-1 min-w-0">
                                <div className="font-medium text-sm line-clamp-1">
                                    {result.mainText}
                                </div>
                                <div className="text-xs text-muted-foreground line-clamp-1">
                                    {result.secondaryText || result.description}
                                </div>
                                {result.source && (
                                    <div className="text-[10px] text-muted-foreground/60 mt-0.5">
                                        via {result.source === 'google' ? 'Google Maps' : 'OpenStreetMap'}
                                    </div>
                                )}
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
};

export default SearchBar;
