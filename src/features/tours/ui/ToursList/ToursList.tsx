import { TourCard } from "@/features/tours/";
import type { TourForUI } from "@/features/tours/model/tours/types.ts";
import styles from "./ToursList.module.css";

interface ToursListProps {
  tours: TourForUI[];
}

export const ToursList = ({ tours }: ToursListProps) => {
  return (
    <div className={styles.grid}>
      {tours.map(tour => (
        <TourCard key={tour.id} tour={tour} />
      ))}
    </div>
  );
};
