import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { ErrorResponse } from "@/shared/api/api";
import type { Tour } from "@/features/tours";

export interface ToursSearchState {
  isLoading: boolean;
  tours: Record<string, Tour[]>;
  error: ErrorResponse | null;
  countryId: string | null;
}

const initialState: ToursSearchState = {
  isLoading: false,
  tours: {},
  error: null,
  countryId: null,
};

const toursSlice = createSlice({
  name: "toursSearch",
  initialState,
  reducers: {
    searchStarted: (state, action: PayloadAction<string>) => {
      state.isLoading = true;
      state.error = null;
      state.countryId = action.payload;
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

    searchReset: () => initialState,
  },
});

export const { searchStarted, setTours, searchFailed, searchReset, searchSkipped } =
  toursSlice.actions;

export default toursSlice.reducer;
