import type { DropdownOption } from "@/shared/ui/Dropdown";
import type { GeoEntity } from "@/shared/api/api";

export type GeoType = GeoEntity["type"];

export interface GeoItem extends DropdownOption {
  type: GeoType;
  id?: string;
  flag?: string;
  countryId?: string;
}
