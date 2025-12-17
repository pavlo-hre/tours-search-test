import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ErrorResponse } from "@/shared/api/api";
import type { Tour } from "@/features/tours";

export interface ToursSearchState {
  isLoading: boolean;
  tours: Record<string, Tour[]>;
  error: ErrorResponse | null;
  countryId: string | null;
  prevCountryId: string | null;
  isSearchCancelling?: boolean;
}

const initialState: ToursSearchState = {
  isLoading: false,
  tours: {},
  error: null,
  countryId: null,
  prevCountryId: null,
  isSearchCancelling: false,
};

const toursSlice = createSlice({
  name: "toursSearch",
  initialState,
  reducers: {
    searchStarted: (state, action: PayloadAction<string>) => {
      state.isLoading = true;
      state.error = null;
      state.countryId = action.payload;
      state.prevCountryId = state.countryId;
    },

    setTours: (state, action: PayloadAction<Tour[]>) => {
      state.isLoading = false;
      state.tours[state.countryId as string] = action.payload;
      state.error = null;
    },

    searchFailed: (state, action: PayloadAction<ErrorResponse>) => {
      state.isLoading = false;
      state.error = action.payload;
    },

    searchSkipped: state => {
      state.isLoading = false;
    },

    setSearchLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },

    setSearchCancelling: (state, action: PayloadAction<boolean>) => {
      state.isSearchCancelling = action.payload;
    },
  },
});

export const {
  searchStarted,
  setTours,
  searchFailed,
  searchSkipped,
  setSearchCancelling,
  setSearchLoading,
} = toursSlice.actions;

export default toursSlice.reducer;
