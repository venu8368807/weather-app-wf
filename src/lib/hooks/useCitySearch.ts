import { useState, useEffect, useCallback } from 'react';

export interface LocationSearchResult {
    name: string;
    country: string;
    country_code?: string;
    latitude?: number;
    longitude?: number;
}

interface UseLocationSearchReturn {
    searchQuery: string;
    updateSearchQuery: (query: string) => void;
    searchResults: LocationSearchResult[];
    isSearching: boolean;
    dropdownVisible: boolean;
    setDropdownVisible: (visible: boolean) => void;
    clearSearchResults: () => void;
}

const removeAccents = (text: string): string => {
    return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
};

export const useCitySearch = (): UseLocationSearchReturn => {
    const [searchQuery, setSearchQuery] = useState('');
    const [searchResults, setSearchResults] = useState<LocationSearchResult[]>([]);
    const [isSearching, setIsSearching] = useState(false);
    const [dropdownVisible, setDropdownVisible] = useState(false);

    useEffect(() => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setDropdownVisible(false);
            return;
        }

        const abortController = new AbortController();
        const debounceTimer = setTimeout(async () => {
            try {
                setIsSearching(true);
                setDropdownVisible(true);

                const apiEndpoint = `https://geocoding-api.open-meteo.com/v1/search?name=${searchQuery}&count=10&language=en&format=json`;
                const response = await fetch(apiEndpoint, { signal: abortController.signal });
                const locationData = await response.json();

                const processedResults = (locationData.results || []).map((location: LocationSearchResult) => ({
                    name: removeAccents(location.name || ''),
                    country: removeAccents(location.country || ''),
                    country_code: location.country_code || '',
                    latitude: location.latitude || 0,
                    longitude: location.longitude || 0,
                }));

                setSearchResults(processedResults);
            } catch (err) {
                if (err instanceof Error && err.name !== 'AbortError') {
                    console.error('Location search error:', err);
                }
            } finally {
                setIsSearching(false);
            }
        }, 400);

        return () => {
            clearTimeout(debounceTimer);
            abortController.abort();
        };
    }, [searchQuery]);

    const updateSearchQuery = useCallback((query: string) => {
        setSearchQuery(query);
    }, []);

    const clearSearchResults = useCallback(() => {
        setSearchResults([]);
        setDropdownVisible(false);
    }, []);

    return {
        searchQuery,
        updateSearchQuery,
        searchResults,
        isSearching,
        dropdownVisible,
        setDropdownVisible,
        clearSearchResults,
    };
};
