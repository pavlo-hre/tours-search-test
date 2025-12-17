import { useCallback, useState } from "react";
import { type GeoItem, GeoSearchService } from "@/features/destination";

export const useGeoSearch = () => {
  const [searchResults, setSearchResults] = useState<GeoItem[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);

  const handleSearch = useCallback(async (query: string, selectedItem?: GeoItem | null) => {
    const isCountrySelected = GeoSearchService.checkIsCountrySelected(selectedItem);
    const shouldSearch = !!query?.trim() && query?.trim()?.length > 1 && !isCountrySelected;
    if (shouldSearch) {
      setSearchLoading(true);
      try {
        const results = await GeoSearchService.searchGeoEntities(query);
        setSearchResults(GeoSearchService.geoEntitiesToGeoItems(results));
      } finally {
        setSearchLoading(false);
      }
    }
  }, []);

  return { searchOptions: searchResults, searchLoading, handleSearch };
};
