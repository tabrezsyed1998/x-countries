import React from "react";
import styles from "./CountryCard.module.css";

const CountryCard = ({ name, flag }) => {
  return (
    <div className={styles.card}>
      <img src={flag} alt={`Flag of ${name}`} className={styles.flag} />
      <p className={styles.name}>{name}</p>
    </div>
  );
};

export default CountryCard;
