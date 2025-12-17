import { configureStore } from "@reduxjs/toolkit";
import countriesReducer from "../features/destination/model/countries/countriesSlice.ts";
import toursReducer from "../features/tours/model/tours/toursSlice.ts";

export const store = configureStore({
  reducer: {
    countries: countriesReducer,
    tours: toursReducer,
  },
  middleware: getDefaultMiddleware => getDefaultMiddleware(),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
