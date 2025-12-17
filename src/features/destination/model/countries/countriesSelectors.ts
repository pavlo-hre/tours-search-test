import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store.ts";
import { CountriesService } from "@/features/destination";

const selectCountriesState = (state: RootState) => state.countries;

export const selectCountries = createSelector(
  [selectCountriesState],
  countriesState => countriesState.countries
);

export const selectCountriesLoading = createSelector(
  [selectCountriesState],
  countriesState => countriesState.isLoading
);

export const selectCountriesError = createSelector(
  [selectCountriesState],
  countriesState => countriesState.error
);

export const selectGeoItemsFromCountries = createSelector(
  [selectCountries],
  CountriesService.countriesToGeoItems
);
