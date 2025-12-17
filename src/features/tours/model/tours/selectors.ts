import { createSelector } from "@reduxjs/toolkit";
import type { RootState } from "@/app/store";

const selectToursState = (state: RootState) => state.tours;

export const selectPricesArray = createSelector(selectToursState, state => state.prices);

export const selectToursSearchError = createSelector(selectToursState, state => state.error);

export const selectToursSearchLoading = createSelector(selectToursState, state => state.isLoading);

export const selectToursLoaded = createSelector(selectToursState, state => state.loaded);
