// Base entities
export type Country = { id: string; name: string; flag: string };
export type City = { id: number; name: string; countryId?: string };
export type Hotel = {
  id: number;
  name: string;
  img: string;
  cityId: number;
  cityName: string;
  countryId: string;
  countryName: string;
};

// getHotel can return Hotel with extra fields or empty object
export type HotelDetails = Hotel & {
  description: string;
  services: {
    wifi: string;
    aquapark: string;
    tennis_court: string;
    laundry: string;
    parking: string;
  };
};

export type HotelResponse = HotelDetails | Record<string, never>;

// Collections as dictionaries
export type CountriesMap = Record<string, Country>;
export type HotelsMap = Record<string, Hotel>;

// Price search (offer)
export type PriceOffer = {
  id: string; // UUID
  amount: number; // 1500–4000
  currency: "usd"; // lowercase per current implementation
  startDate: string; // YYYY-MM-DD (today +2..5)
  endDate: string; // YYYY-MM-DD (start +4..7)
  hotelID?: string; // added in price search results
};

// Price search response (ready results)
export type PricesMap = Record<string, PriceOffer>;

// Geo search suggestions
export type GeoEntity =
  | (Country & { type: "country" })
  | (City & { type: "city" })
  | (Hotel & { type: "hotel" });

export type GeoResponse = Record<string, GeoEntity>;

// Unified error
export type ErrorResponse = {
  code: number; // 400, 404, 425
  error: true;
  message: string;
  waitUntil?: string; // ISO for 425
};

// Successful special responses
export type StartSearchResponse = {
  token: string;
  waitUntil: string; // ISO when results can be requested
};

export type GetSearchPricesResponse = {
  prices: PricesMap;
};

export type StopSearchResponse = {
  message: string;
};

// API Functions
export function getCountries(): Promise<Response>;
export function searchGeo(query?: string): Promise<Response>;
export function startSearchPrices(countryID: string): Promise<Response>;
export function getSearchPrices(token: string): Promise<Response>;
export function stopSearchPrices(token: string): Promise<Response>;
export function getHotels(countryID: string): Promise<Response>;
export function getHotel(hotelId: number | string): Promise<Response>;
export function getPrice(priceId: string): Promise<Response>;
