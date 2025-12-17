import { useAppSelector } from "@/shared/hooks/redux";
import {
  selectToursSearchError,
  selectToursSearchLoading,
  selectToursSearchCountryId,
  selectToursByCountry,
  selectToursSearchCancelling,
} from "@/features/tours";
import styles from "./SearchResults.module.css";
import { ToursList } from "@/features/tours";

export const SearchResults = () => {
  const isLoading = useAppSelector(selectToursSearchLoading);
  const tours = useAppSelector(selectToursByCountry);
  const error = useAppSelector(selectToursSearchError);
  const toursCountryId = useAppSelector(selectToursSearchCountryId);
  const isCancelling = useAppSelector(selectToursSearchCancelling);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>
            {isCancelling
              ? "Скасування результатів пошуку..."
              : "Завантаження результатів пошуку..."}
            .
          </p>
        </div>
      );
    }

    if (error) {
      return (
        <div className={styles.error}>
          <h3>Помилка пошуку</h3>
          <p>{error.message}</p>
        </div>
      );
    }

    if (!toursCountryId) {
      return null;
    }

    if (tours.length === 0) {
      return (
        <div className={styles.empty}>
          <p>За вашим запитом турів не знайдено</p>
        </div>
      );
    }

    if (tours.length > 0) {
      return (
        <div className={styles.results}>
          <ToursList tours={tours} />
        </div>
      );
    }
    return null;
  };

  const content = renderContent();

  if (!content) {
    return null;
  }

  return <div className={styles.container}>{content}</div>;
};
