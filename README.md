# 🌍 X-Countries

A simple React application built using **Vite** that displays a list of countries along with their flags using the public API from [XCountries Backend](https://xcountries-backend.labs.crio.do/all).  
Each country is shown in a card with a uniform flag size and name below it.

---

## 🚀 Features

✅ Fetches live country data from API  
✅ Displays flag and country name in a responsive grid layout  
✅ Separate reusable components (`CountryList`, `CountryCard`)  
✅ Modular CSS styling using `.module.css`  
✅ Proper error handling with descriptive console messages  
✅ Accessibility-friendly with `alt` text for every flag

---

## 🧩 Tech Stack

- **React 18**
- **Vite** (for fast development and build)
- **CSS Modules**
- **Fetch API** (for data fetching)

---

## 📦 API Used

> **Endpoint:** [https://xcountries-backend.labs.crio.do/all](https://xcountries-backend.labs.crio.do/all)

### Example Response:

```json
[
  {
    "name": "Afghanistan",
    "flag": "https://flagcdn.com/w320/af.png",
    "abbr": "af"
  },
  {
    "name": "Albania",
    "flag": "https://flagcdn.com/w320/al.png",
    "abbr": "al"
  }
]
```
