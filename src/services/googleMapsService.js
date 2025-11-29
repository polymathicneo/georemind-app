import { Loader } from '@googlemaps/js-api-loader';

/**
 * Google Maps Service
 * Provides location services using Google Maps Platform APIs
 * Falls back to Nominatim if Google Maps is unavailable
 */

class GoogleMapsService {
    constructor() {
        this.loader = null;
        this.google = null;
        this.placesService = null;
        this.geocoder = null;
        this.autocompleteService = null;
        this.sessionToken = null;
        this.isInitialized = false;
        this.apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    }

    /**
     * Initialize Google Maps API
     */
    async initialize() {
        if (this.isInitialized) return true;

        if (!this.apiKey || this.apiKey === 'your_api_key_here' || this.apiKey.trim() === '') {
            console.warn('Google Maps API key not configured. Using Nominatim fallback.');
            return false;
        }

        try {
            this.loader = new Loader({
                apiKey: this.apiKey,
                version: 'weekly',
                libraries: ['places', 'geocoding']
            });

            this.google = await this.loader.load();
            this.geocoder = new this.google.maps.Geocoder();
            this.autocompleteService = new this.google.maps.places.AutocompleteService();
            this.sessionToken = new this.google.maps.places.AutocompleteSessionToken();
            this.isInitialized = true;

            console.log('Google Maps API initialized successfully');
            return true;
        } catch (error) {
            console.error('Failed to initialize Google Maps API:', error);
            return false;
        }
    }

    /**
     * Search for places using Google Places Autocomplete
     * @param {string} query - Search query
     * @returns {Promise<Array>} Array of place predictions
     */
    async searchPlaces(query) {
        if (!query || query.length < 2) return [];

        // Try Google Places first
        if (await this.initialize()) {
            try {
                const request = {
                    input: query,
                    sessionToken: this.sessionToken,
                };

                return new Promise((resolve, reject) => {
                    this.autocompleteService.getPlacePredictions(request, (predictions, status) => {
                        if (status === this.google.maps.places.PlacesServiceStatus.OK && predictions) {
                            const results = predictions.map(prediction => ({
                                placeId: prediction.place_id,
                                description: prediction.description,
                                mainText: prediction.structured_formatting.main_text,
                                secondaryText: prediction.structured_formatting.secondary_text,
                                types: prediction.types,
                                source: 'google'
                            }));
                            resolve(results);
                        } else if (status === this.google.maps.places.PlacesServiceStatus.ZERO_RESULTS) {
                            resolve([]);
                        } else {
                            reject(new Error(`Places API error: ${status}`));
                        }
                    });
                });
            } catch (error) {
                console.error('Google Places search failed:', error);
                return this.fallbackToNominatim(query);
            }
        }

        // Fallback to Nominatim
        return this.fallbackToNominatim(query);
    }

    /**
     * Get place details by place ID
     * @param {string} placeId - Google Place ID
     * @returns {Promise<Object>} Place details with coordinates
     */
    async getPlaceDetails(placeId) {
        if (!await this.initialize()) {
            throw new Error('Google Maps not initialized');
        }

        try {
            const request = {
                placeId: placeId,
                fields: ['geometry', 'formatted_address', 'name', 'types', 'address_components']
            };

            return new Promise((resolve, reject) => {
                // Create a temporary div for PlacesService (required by Google Maps API)
                const div = document.createElement('div');
                const service = new this.google.maps.places.PlacesService(div);

                service.getDetails(request, (place, status) => {
                    if (status === this.google.maps.places.PlacesServiceStatus.OK && place) {
                        resolve({
                            lat: place.geometry.location.lat(),
                            lng: place.geometry.location.lng(),
                            formattedAddress: place.formatted_address,
                            name: place.name,
                            types: place.types,
                            source: 'google'
                        });
                    } else {
                        reject(new Error(`Place details error: ${status}`));
                    }
                });
            });
        } catch (error) {
            console.error('Failed to get place details:', error);
            throw error;
        }
    }

    /**
     * Reverse geocode coordinates to address
     * @param {number} lat - Latitude
     * @param {number} lng - Longitude
     * @returns {Promise<Object>} Address information
     */
    async reverseGeocode(lat, lng) {
        if (await this.initialize()) {
            try {
                const request = {
                    location: { lat, lng }
                };

                return new Promise((resolve, reject) => {
                    this.geocoder.geocode(request, (results, status) => {
                        if (status === 'OK' && results && results.length > 0) {
                            const result = results[0];
                            resolve({
                                formattedAddress: result.formatted_address,
                                addressComponents: result.address_components,
                                placeId: result.place_id,
                                types: result.types,
                                source: 'google'
                            });
                        } else {
                            reject(new Error(`Geocoding error: ${status}`));
                        }
                    });
                });
            } catch (error) {
                console.error('Google reverse geocoding failed:', error);
                return this.fallbackReverseGeocode(lat, lng);
            }
        }

        // Fallback to Nominatim
        return this.fallbackReverseGeocode(lat, lng);
    }

    /**
     * Geocode address to coordinates
     * @param {string} address - Address string
     * @returns {Promise<Object>} Coordinates and address info
     */
    async geocode(address) {
        if (await this.initialize()) {
            try {
                const request = { address };

                return new Promise((resolve, reject) => {
                    this.geocoder.geocode(request, (results, status) => {
                        if (status === 'OK' && results && results.length > 0) {
                            const result = results[0];
                            resolve({
                                lat: result.geometry.location.lat(),
                                lng: result.geometry.location.lng(),
                                formattedAddress: result.formatted_address,
                                placeId: result.place_id,
                                types: result.types,
                                source: 'google'
                            });
                        } else {
                            reject(new Error(`Geocoding error: ${status}`));
                        }
                    });
                });
            } catch (error) {
                console.error('Google geocoding failed:', error);
                throw error;
            }
        }

        throw new Error('Google Maps not initialized');
    }

    /**
     * Fallback to Nominatim for place search
     * @param {string} query - Search query
     * @returns {Promise<Array>} Array of results
     */
    async fallbackToNominatim(query) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`
            );
            const data = await response.json();

            return data.map(result => ({
                placeId: result.place_id,
                description: result.display_name,
                mainText: result.display_name.split(',')[0],
                secondaryText: result.display_name.split(',').slice(1).join(','),
                lat: parseFloat(result.lat),
                lng: parseFloat(result.lon),
                types: [result.type],
                source: 'nominatim'
            }));
        } catch (error) {
            console.error('Nominatim fallback failed:', error);
            return [];
        }
    }

    /**
     * Fallback to Nominatim for reverse geocoding
     * @param {number} lat - Latitude
     * @param {number} lng - Longitude
     * @returns {Promise<Object>} Address information
     */
    async fallbackReverseGeocode(lat, lng) {
        try {
            const response = await fetch(
                `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`
            );
            const data = await response.json();

            return {
                formattedAddress: data.display_name,
                addressComponents: data.address,
                placeId: data.place_id,
                types: [data.type],
                source: 'nominatim'
            };
        } catch (error) {
            console.error('Nominatim reverse geocoding failed:', error);
            throw error;
        }
    }

    /**
     * Reset session token (call after user selects a place)
     */
    resetSessionToken() {
        if (this.google) {
            this.sessionToken = new this.google.maps.places.AutocompleteSessionToken();
        }
    }
}

// Export singleton instance
export const googleMapsService = new GoogleMapsService();
export default googleMapsService;
