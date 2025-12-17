import { startSearchPrices, getSearchPrices, getHotels, type HotelsMap } from "@/shared/api/api";
import { delay, waitUntil } from "@/shared/lib/asyncHelpers";
import type {
  StartSearchResponse,
  GetSearchPricesResponse,
  PricesMap,
  ErrorResponse,
  PriceOffer,
} from "@/shared/api/api";
import { BaseReduxService } from "@/shared/lib";
import { ApiTransformService } from "@/shared/lib/ApiTransform.service";
import { searchFailed, searchSkipped, searchStarted, setTours } from "@/features/tours";

export class ToursSearchService extends BaseReduxService {
  private static readonly MAX_RETRIES = 2;
  private static readonly POLL_INTERVAL = 1000;

  static async searchPrices(countryId: string): Promise<void> {
    this.dispatch(searchStarted(countryId));

    if (this.checkIfToursByCountryLoaded(countryId)) {
      this.dispatch(searchSkipped());
      return;
    }

    let attempt = 0;

    while (attempt < this.MAX_RETRIES) {
      try {
        const { token, waitUntil: waitUntilTime } = await this.startSearch(countryId);
        await waitUntil(waitUntilTime, this.POLL_INTERVAL);

        const pricesMap = await this.pollResults(token);
        const pricesArray = this.transformAndSortPrices(pricesMap);

        if (pricesArray.length) {
          const hotelsMap = await this.fetchHotels(countryId);

          const tours = pricesArray.map(price => ({
            ...price,
            hotel: price?.hotelID ? hotelsMap[price.hotelID] : undefined,
          }));

          this.dispatch(setTours(tours));
          return;
        }

        this.dispatch(setTours([]));
        return;
      } catch (error) {
        attempt++;

        if (attempt >= this.MAX_RETRIES) {
          this.handleError(error);
          throw error;
        }

        await delay(this.POLL_INTERVAL);
      }
    }
  }

  private static async startSearch(countryId: string): Promise<StartSearchResponse> {
    try {
      const response = await startSearchPrices(countryId);
      return await response.json();
    } catch (error) {
      if (error instanceof Response) {
        const errorData: ErrorResponse = await error.json();
        throw errorData;
      }
      throw error;
    }
  }

  private static async pollResults(token: string): Promise<PricesMap> {
    try {
      const response = await getSearchPrices(token);
      const data: GetSearchPricesResponse = await response.json();
      return data.prices;
    } catch (error) {
      if (error instanceof Response) {
        const errorData: ErrorResponse = await error.json();

        if (errorData.code === 425 && errorData.waitUntil) {
          await waitUntil(errorData.waitUntil, this.POLL_INTERVAL);
          return this.pollResults(token);
        }

        throw errorData;
      }
      throw error;
    }
  }

  private static handleError(error: unknown): void {
    let errorResponse: ErrorResponse;

    if (typeof error === "object" && error !== null && "code" in error) {
      errorResponse = error as ErrorResponse;
    } else {
      errorResponse = {
        code: 500,
        error: true,
        message: error instanceof Error ? error.message : "Unknown error",
      };
    }

    this.dispatch(searchFailed(errorResponse));
  }

  private static transformAndSortPrices(pricesMap: PricesMap): PriceOffer[] {
    const pricesArray = ApiTransformService.mapToArray<PriceOffer>(pricesMap);
    return pricesArray.sort((a, b) => a.amount - b.amount);
  }

  static async fetchHotels(countryId: string): Promise<HotelsMap> {
    const response = await getHotels(countryId);
    return await response.json();
  }

  static checkIfToursByCountryLoaded(countryId: string): boolean {
    return !!this.state.tours.tours[countryId];
  }
}
