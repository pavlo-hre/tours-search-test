import type { Hotel, PriceOffer } from "@/shared/api/api";

export type { ToursSearchState } from "./toursSlice.ts";

export interface Tour extends PriceOffer {
  hotel?: Hotel;
}

interface HotelWithCountryFlag extends Hotel {
  countryFlag?: string;
}

export interface TourForUI extends Tour {
  hotel: HotelWithCountryFlag;
}
