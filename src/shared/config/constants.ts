export default {
  RAPID_API: {
    KEY: import.meta.env.VITE_RAPIDAPI_KEY,
    BASE_URL: "https://sky-scrapper.p.rapidapi.com",
    HEADERS: {
      "x-rapidapi-key": import.meta.env.VITE_RAPIDAPI_KEY,
      "x-rapidapi-host": "sky-scrapper.p.rapidapi.com"
    }
  }
};