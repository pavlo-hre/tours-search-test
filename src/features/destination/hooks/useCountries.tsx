import { useAppSelector } from "@/shared/hooks/redux.ts";
import {
  CountriesService,
  selectCountries,
  selectCountriesError,
  selectCountriesLoading,
  selectGeoItemsFromCountries,
} from "@/features/destination";
import { useEffect } from "react";

export const useCountries = () => {
  const countriesOptions = useAppSelector(selectGeoItemsFromCountries);
  const countries = useAppSelector(selectCountries);
  const countriesLoading = useAppSelector(selectCountriesLoading);
  const countriesError = useAppSelector(selectCountriesError);

  useEffect(() => {
    CountriesService.loadCountriesToStore();
  }, []);

  return { countriesOptions, countriesLoading, countriesError, countries };
};
