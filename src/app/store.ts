import { configureStore } from "@reduxjs/toolkit";
import countriesReducer from "../features/destination/model/countries/countriesSlice.ts";

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
