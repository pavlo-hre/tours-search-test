import { formatDate } from "@/shared/lib/formatDate.ts";
import type { TourForUI } from "@/features/tours/model/tours/types.ts";
import styles from "./TourCard.module.css";

interface TourCardProps {
  tour: TourForUI;
}

export const TourCard = ({ tour }: TourCardProps) => {
  const { hotel, startDate, amount, currency } = tour;
  return (
    <div className={styles.card}>
      {hotel.img && (
        <div className={styles.cardImageBox}>
          <img src={hotel.img} alt={hotel.name} />
        </div>
      )}
      <h3 className={styles.title}>{hotel.name}</h3>
      <div className={styles.locationBox}>
        {hotel.countryFlag && (
          <img src={hotel.countryFlag} alt={hotel.countryName} className={styles.flag} />
        )}
        <div>
          <span>{hotel.countryName.trim()}</span>
          <span>{hotel.cityName ? `, ${hotel.cityName}` : ""}</span>
        </div>
      </div>
      <div className={styles.datesBox}>
        <div className={styles.dateTitle}>Старт туру:</div>
        <div className={styles.dateValue}>{formatDate(startDate)}</div>
      </div>
      <div className={styles.price}>
        {amount} {currency.toUpperCase()}
      </div>
      <a href="" className={styles.link}>
        Відкрити ціну
      </a>
    </div>
  );
};
