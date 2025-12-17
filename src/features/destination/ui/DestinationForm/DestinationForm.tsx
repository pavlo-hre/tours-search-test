import { Controller, useForm, useWatch } from "react-hook-form";
import { DestinationField, type GeoItem } from "@/features/destination";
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

  const isLoading = false;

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

  const onSubmit = (data: SearchFormData) => {
    if (!data.selectedDestination) {
      setError("selectedDestination", {
        type: "required",
        message: "Будь ласка оберіть напрямок зі списку",
      });
      return;
    }
  };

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
        {errors.selectedDestination?.message && (
          <span className={styles.error}>{String(errors.selectedDestination.message)}</span>
        )}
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
