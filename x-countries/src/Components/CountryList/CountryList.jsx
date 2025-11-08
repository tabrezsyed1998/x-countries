// src/components/CountryList/CountryList.jsx
import React, { useEffect, useState } from "react";
import styles from "./CountryList.module.css";
import { fetchCountries } from "../../apis/countriesApi";
import CountryCard from "../CountryCard/CountryCard";

const CountryList = () => {
  const [countries, setCountries] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const getCountries = async () => {
      try {
        const data = await fetchCountries();
        setCountries(data);
      } catch (error) {
        console.error("Error fetching data:", error);
      } finally {
        setLoading(false);
      }
    };
    getCountries();
  }, []);

  if (loading) {
    return <p className={styles.loading}>Loading countries...</p>;
  }

  return (
    <div className={styles.gridContainer}>
      {countries.map((country) => (
        <CountryCard
          key={country.abbr}
          name={country.name}
          flag={country.flag}
        />
      ))}
    </div>
  );
};

export default CountryList;
