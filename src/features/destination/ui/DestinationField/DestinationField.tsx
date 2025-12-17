import { ComboBox } from "@/shared/ui/ComboBox";
import { LocationIcon, HotelIcon, CountryIcon } from "@/shared/ui/icons";
import { type GeoItem, useDestinationOptions } from "@/features/destination";
import type { InputHTMLAttributes } from "react";
import styles from "./DestinationField.module.css";

interface DestinationFieldProps {
  value: string;
  onChange: (value: string) => void;
  onSelect: (item: GeoItem | null) => void;
  selectedItem: GeoItem | null;
  inputProps?: InputHTMLAttributes<HTMLInputElement>;
}

export const DestinationField = ({
  value,
  onChange,
  onSelect,
  selectedItem,
  inputProps,
}: DestinationFieldProps) => {
  const { options } = useDestinationOptions({ inputValue: value, selectedItem });

  const getIconOrFlag = (option: GeoItem) => {
    switch (option.type) {
      case "country":
        return option.flag ? (
          <img src={option.flag} alt={option.label} className={styles.flag} />
        ) : (
          <CountryIcon />
        );
      case "city":
        return <LocationIcon />;
      case "hotel":
        return <HotelIcon />;
      default:
        return <LocationIcon />;
    }
  };

  const renderOption = (option: GeoItem) => (
    <div className={styles.optionContent}>
      <span className={styles.optionIcon}>{getIconOrFlag(option)}</span>
      <span className={styles.optionName}>{option.label}</span>
    </div>
  );

  return (
    <ComboBox
      options={options}
      value={value}
      onChange={onChange}
      onSelect={onSelect}
      inputProps={{ ...inputProps, value, placeholder: "Виберіть країну, місто або готель..." }}
      noOptionsText="Нічого не знайдено"
      renderOption={renderOption}
    />
  );
};
