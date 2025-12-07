
// Basic type for Nominatim result
export interface SearchResult {
    place_id: number;
    licence: string;
    osm_type: string;
    osm_id: number;
    boundingbox: string[];
    lat: string;
    lon: string;
    display_name: string;
    class: string;
    type: string;
    importance: number;
}

export const searchAddress = async (query: string): Promise<SearchResult[]> => {
    if (!query || query.length < 3) return [];

    try {
        const response = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}`);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Geocoding error:", error);
        return [];
    }
};
