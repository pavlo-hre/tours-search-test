import { type GeoEntity, searchGeo } from "@/shared/api/api";
import { BaseReduxService } from "@/shared/lib/BaseRedux.service.ts";
import { ApiTransformService } from "@/shared/lib/ApiTransform.service.ts";
import type { GeoItem } from "@/features/destination";

export class GeoSearchService extends BaseReduxService {
  static async searchGeoEntities(query: string): Promise<GeoEntity[]> {
    const response = await searchGeo(query);
    return ApiTransformService.transformMapResponse<GeoEntity>(response);
  }

  static checkIsCountrySelected(selectedItem: GeoItem | null | undefined): boolean {
    return selectedItem?.type === "country";
  }

  static shouldShowCountries(
    inputValue: string | undefined,
    selectedItem: GeoItem | null | undefined
  ): boolean {
    return !inputValue || this.checkIsCountrySelected(selectedItem);
  }

  static geoEntitiesToGeoItems(entities: GeoEntity[]): GeoItem[] {
    return entities.map(entity => {
      switch (entity.type) {
        case "country":
          return {
            value: entity.id,
            label: entity.name,
            type: "country" as const,
            flag: entity.flag,
            countryId: entity.id,
          };
        case "city":
          return {
            value: String(entity.id),
            label: entity.name,
            type: "city" as const,
            countryId: entity.countryId,
          };
        case "hotel":
          return {
            value: String(entity.id),
            label: entity.name,
            type: "hotel" as const,
            countryId: entity.countryId,
          };
      }
    });
  }
}
