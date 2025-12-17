import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";
import type { Tour, TourForUI } from "@/features/tours/model/tours/types.ts";

const selectToursState = (state: RootState) => state.tours;
const selectCountriesState = (state: RootState) => state.countries;

export const selectToursSearchCountryId = createSelector(
  selectToursState,
  state => state.countryId
);

export const selectToursByCountry = createSelector(
  [selectToursState, selectToursSearchCountryId, selectCountriesState],
  (toursState, countryId, countries): TourForUI[] => {
    const flag = countries.countries.find(country => country.id === countryId)?.flag ?? "";
    return countryId && countryId in toursState.tours
      ? toursState.tours[countryId]
          .filter((tour): tour is Tour & { hotel: NonNullable<Tour["hotel"]> } => !!tour.hotel)
          .map(tour => ({
            ...tour,
            hotel: {
              ...tour.hotel,
              countryFlag: flag,
            },
          }))
      : [];
  }
);

export const selectToursSearchError = createSelector(selectToursState, state => state.error);

export const selectToursSearchLoading = createSelector(selectToursState, state => state.isLoading);

export const selectToursSearchCancelling = createSelector(
  selectToursState,
  state => state.isSearchCancelling
);

export const selectPrevSearchCountryId = createSelector(
  selectToursState,
  state => state.prevCountryId
);
