import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Country } from "@/shared/api/api";

interface CountriesState {
  countries: Country[];
  isLoading: boolean;
  error: string | null;
}

const initialState: CountriesState = {
  countries: [],
  isLoading: false,
  error: null,
};

export const countriesSlice = createSlice({
  name: "countries",
  initialState,
  reducers: {
    setCountries: (state, action: PayloadAction<Country[]>) => {
      state.countries = action.payload;
      state.isLoading = false;
      state.error = null;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string>) => {
      state.error = action.payload;
      state.isLoading = false;
    },
  },
});

export const { setCountries, setLoading, setError } = countriesSlice.actions;
export default countriesSlice.reducer;
