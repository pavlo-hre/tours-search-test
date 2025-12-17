import { type GeoItem, GeoSearchService, useCountries, useGeoSearch } from "@/features/destination";
import { useDebouncedValue } from "@/shared/hooks/useDebouncedValue.ts";
import { useEffect } from "react";

interface UseDestinationOptionsParams {
  inputValue: string;
  selectedItem: GeoItem | null;
}

export const useDestinationOptions = ({
  inputValue,
  selectedItem,
}: UseDestinationOptionsParams) => {
  const debouncedValue = useDebouncedValue(inputValue, 300);
  const { countriesOptions, countriesLoading } = useCountries();
  const { searchLoading, searchOptions, handleSearch } = useGeoSearch();

  useEffect(() => {
    handleSearch(debouncedValue, selectedItem);
  }, [debouncedValue, handleSearch, selectedItem]);

  const shouldShowCountries = GeoSearchService.shouldShowCountries(inputValue, selectedItem);
  const options = shouldShowCountries ? countriesOptions : searchOptions;

  const isLoading = shouldShowCountries ? countriesLoading : searchLoading;

  return {
    options,
    isLoading,
  };
};
