import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { PriceOffer, ErrorResponse } from "@/shared/api/api";

export interface ToursSearchState {
  isLoading: boolean;
  loaded: boolean;
  prices: PriceOffer[];
  error: ErrorResponse | null;
}

const initialState: ToursSearchState = {
  isLoading: false,
  loaded: false,
  prices: [],
  error: null,
};

const toursSlice = createSlice({
  name: "toursSearch",
  initialState,
  reducers: {
    searchStarted: state => {
      state.isLoading = true;
      state.prices = [];
      state.error = null;
      state.loaded = false;
    },

    searchSuccess: (state, action: PayloadAction<PriceOffer[]>) => {
      state.isLoading = false;
      state.prices = action.payload;
      state.error = null;
      state.loaded = true;
    },

    searchFailed: (state, action: PayloadAction<ErrorResponse>) => {
      state.isLoading = false;
      state.error = action.payload;
      state.prices = [];
      state.loaded = false;
    },

    searchReset: () => initialState,
  },
});

export const { searchStarted, searchSuccess, searchFailed, searchReset } = toursSlice.actions;

export default toursSlice.reducer;
