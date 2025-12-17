import { Controller, useForm, useWatch } from "react-hook-form";
import { CountriesService, DestinationField, type GeoItem } from "@/features/destination";
import { ToursSearchService, selectToursSearchLoading } from "@/features/tours";
import { useAppSelector } from "@/shared/hooks/redux";
import { Button } from "@/shared/ui/Button";
import styles from "./DestinationForm.module.css";

interface SearchFormData {
  destinationQuery: string;
  selectedDestination: GeoItem | null;
}

export const DestinationForm = () => {
  const {
    control,
    handleSubmit,
    setValue,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm<SearchFormData>({
    defaultValues: {
      destinationQuery: "",
      selectedDestination: null,
    },
  });

  const isLoading = useAppSelector(selectToursSearchLoading);

  const selectedDestination = useWatch({
    control,
    name: "selectedDestination",
  });

  const handleDestinationSelect = (item: GeoItem | null) => {
    setValue("selectedDestination", item);
    setValue("destinationQuery", item?.label || "");
    if (item) {
      clearErrors("selectedDestination");
    }
  };

  const setDestinationError = () => {
    setError("selectedDestination", {
      type: "required",
      message: "Будь ласка оберіть напрямок зі списку",
    });
  };

  const onSubmit = async (data: SearchFormData) => {
    if (isLoading) {
      return;
    }

    if (!data.selectedDestination) {
      setDestinationError();
      return;
    }
    try {
      const countryId = CountriesService.getCountryId(data.selectedDestination);
      if (countryId) {
        await ToursSearchService.searchPrices(countryId);
      } else {
        setDestinationError();
      }
    } catch (error) {
      console.error("Search failed:", error);
    }
  };

  const errorMsg = errors.selectedDestination?.message;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
      <h2 className={styles.formTitle}>Форма пошуку турів</h2>
      <div className={styles.formField}>
        <Controller
          name="destinationQuery"
          control={control}
          render={({ field }) => (
            <DestinationField
              value={field.value}
              onChange={value => {
                setValue("selectedDestination", null);
                field.onChange(value);
              }}
              onSelect={handleDestinationSelect}
              selectedItem={selectedDestination}
            />
          )}
        />
        {errorMsg && <span className={styles.error}>{String(errorMsg)}</span>}
        <Controller
          name="selectedDestination"
          control={control}
          render={({ field }) => <input type="hidden" value={field.value?.value ?? ""} />}
        />
      </div>
      <Button type="submit" className={styles.submitButton} disabled={isLoading}>
        {isLoading ? "Пошук турів..." : "Знайти"}
      </Button>
    </form>
  );
};
