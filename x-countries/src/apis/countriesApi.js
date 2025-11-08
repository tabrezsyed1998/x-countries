export const fetchCountries = async () => {
  try {
    const response = await fetch("https://xcountries-backend.labs.crio.do/all");
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
};
