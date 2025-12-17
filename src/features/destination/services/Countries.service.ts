import { type Country, getCountries } from "@/shared/api/api";
import { BaseReduxService } from "@/shared/lib/BaseRedux.service.ts";
import { ApiTransformService } from "@/shared/lib/ApiTransform.service.ts";
import {
  setCountries,
  setError,
  setLoading,
} from "@/features/destination/model/countries/countriesSlice.ts";
import type { GeoItem } from "@/features/destination";

export class CountriesService extends BaseReduxService {
  static async fetchCountries(): Promise<Country[]> {
    const response = await getCountries();
    return ApiTransformService.transformMapResponse<Country>(response);
  }

  static getCountriesFromState(): Country[] {
    return this.state.countries.countries;
  }

  static checkIfCountriesLoadedToState(): boolean {
    return this.getCountriesFromState().length > 0;
  }

  static async loadCountriesToStore(): Promise<void> {
    if (this.checkIfCountriesLoadedToState()) {
      return;
    }
    try {
      this.dispatch(setLoading(true));

      const countries = await this.fetchCountries();

      this.dispatch(setCountries(countries));
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : "Failed to fetch countries";
      this.dispatch(setError(errorMessage));
      throw error;
    }
  }

  static countriesToGeoItems(countries: Country[]): GeoItem[] {
    return countries.map(country => ({
      value: country.id,
      label: country.name,
      type: "country" as const,
      flag: country.flag,
    }));
  }

  static getCountryId(selectedItem: GeoItem | null): string | null {
    if (!selectedItem) return null;

    if (selectedItem.type === "country") {
      return selectedItem.id || selectedItem.value.toString();
    }

    if ("countryId" in selectedItem && selectedItem.countryId) {
      return selectedItem.countryId;
    }

    return null;
  }
}
