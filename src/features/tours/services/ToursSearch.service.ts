import {
  startSearchPrices,
  getSearchPrices,
  getHotels,
  stopSearchPrices,
  type HotelsMap,
} from "@/shared/api/api";
import { cancellableDelay, cancellableWaitUntil } from "@/shared/lib/asyncHelpers";
import type {
  StartSearchResponse,
  GetSearchPricesResponse,
  PricesMap,
  ErrorResponse,
  PriceOffer,
} from "@/shared/api/api";
import { BaseReduxService } from "@/shared/lib";
import { ApiTransformService } from "@/shared/lib/ApiTransform.service";
import {
  searchFailed,
  searchSkipped,
  searchStarted,
  setSearchCancelling,
  setSearchLoading,
  setTours,
} from "@/features/tours";

export class ToursSearchService extends BaseReduxService {
  private static readonly MAX_RETRIES = 2;
  private static readonly POLL_INTERVAL = 1000;
  private static activeSearchToken: string | null = null;
  private static currentSearchId = 0;
  private static abortController: AbortController | null = null;

  private static isSearchSuperseded(searchId: number): boolean {
    return searchId !== this.currentSearchId;
  }

  private static async checkAndCleanupIfSuperseded(
    searchId: number,
    token?: string
  ): Promise<boolean> {
    if (this.isSearchSuperseded(searchId)) {
      if (token) {
        await this.stopSearch(token);
      }
      return true;
    }
    return false;
  }

  static async searchPrices(countryId: string): Promise<void> {
    const searchId = ++this.currentSearchId;

    const prevAbortController = this.abortController;
    this.abortController = new AbortController();
    const signal = this.abortController.signal;

    this.dispatch(searchStarted(countryId));

    if (this.activeSearchToken) {
      this.dispatch(setSearchCancelling(true));
      await this.stopSearch();
    }

    prevAbortController?.abort();

    if (this.isSearchSuperseded(searchId)) {
      return;
    }

    if (this.checkIfToursByCountryLoaded(countryId)) {
      this.dispatch(searchSkipped());
      return;
    }

    let attempt = 0;

    while (attempt < this.MAX_RETRIES) {
      if (this.isSearchSuperseded(searchId)) {
        return;
      }

      try {
        const { token, waitUntil: waitUntilTime } = await this.startSearch(countryId);
        this.activeSearchToken = token;

        if (await this.checkAndCleanupIfSuperseded(searchId, token)) {
          return;
        }

        await cancellableWaitUntil(waitUntilTime, this.POLL_INTERVAL, signal);

        if (await this.checkAndCleanupIfSuperseded(searchId, token)) {
          return;
        }

        const pricesMap = await this.pollResults(token, searchId, signal);

        if (await this.checkAndCleanupIfSuperseded(searchId, token)) {
          return;
        }

        const pricesArray = this.transformAndSortPrices(pricesMap);

        if (pricesArray.length) {
          const hotelsMap = await this.fetchHotels(countryId);

          if (await this.checkAndCleanupIfSuperseded(searchId, token)) {
            return;
          }

          const tours = pricesArray.map(price => ({
            ...price,
            hotel: price?.hotelID ? hotelsMap[price.hotelID] : undefined,
          }));

          this.dispatch(setTours(tours));
        } else {
          this.dispatch(setSearchLoading(false));
        }

        this.activeSearchToken = null;
      } catch (error) {
        if (error instanceof DOMException && error.name === "AbortError") {
          return;
        }

        attempt++;

        if (attempt >= this.MAX_RETRIES) {
          if (searchId === this.currentSearchId) {
            this.handleError(error);
          }
          throw error;
        }

        await cancellableDelay(this.POLL_INTERVAL, signal);
      }
    }
  }

  private static async startSearch(countryId: string): Promise<StartSearchResponse> {
    try {
      const response = await startSearchPrices(countryId);
      return await response.json();
    } catch (error) {
      if (error instanceof Response) {
        throw (await error.json()) as ErrorResponse;
      }
      throw error;
    }
  }

  private static async pollResults(
    token: string,
    searchId: number,
    signal: AbortSignal
  ): Promise<PricesMap> {
    if (this.isSearchSuperseded(searchId)) {
      return {};
    }

    try {
      const response = await getSearchPrices(token);
      const data: GetSearchPricesResponse = await response.json();
      return data.prices;
    } catch (error) {
      if (error instanceof Response) {
        const errorData: ErrorResponse = await error.json();

        if (errorData.code === 425 && errorData.waitUntil) {
          if (this.isSearchSuperseded(searchId)) {
            return {};
          }

          await cancellableWaitUntil(errorData.waitUntil, this.POLL_INTERVAL, signal);
          return this.pollResults(token, searchId, signal);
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

  static async stopSearch(tokenToStop?: string): Promise<void> {
    const token = tokenToStop ?? this.activeSearchToken;

    if (!token) {
      return;
    }

    try {
      await stopSearchPrices(token);
    } catch (error) {
      if (error instanceof Response) {
        const errorData: ErrorResponse = await error.json();
        console.error("Failed to stop search:", errorData.message);
      }
    } finally {
      if (this.activeSearchToken === token) {
        this.activeSearchToken = null;
        this.dispatch(setSearchCancelling(false));
      }
    }
  }
}
