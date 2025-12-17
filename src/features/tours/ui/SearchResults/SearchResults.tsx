import { useAppSelector } from "@/shared/hooks/redux";
import {
  selectToursSearchError,
  selectToursSearchLoading,
  selectPricesArray,
  selectToursLoaded,
} from "@/features/tours";
import styles from "./SearchResults.module.css";

export const SearchResults = () => {
  const isLoading = useAppSelector(selectToursSearchLoading);
  const prices = useAppSelector(selectPricesArray);
  const error = useAppSelector(selectToursSearchError);
  const toursLoaded = useAppSelector(selectToursLoaded);

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Завантаження результатів пошуку...</p>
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

    if (!toursLoaded) {
      return null;
    }

    if (prices.length === 0) {
      return (
        <div className={styles.empty}>
          <p>За вашим запитом турів не знайдено</p>
        </div>
      );
    }

    if (prices.length > 0) {
      return (
        <div className={styles.results}>
          <h3>Знайдено турів: {prices.length}</h3>
          <div>
            {prices.map(price => (
              <div key={price.id}>{price.hotelID}</div>
            ))}
          </div>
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
